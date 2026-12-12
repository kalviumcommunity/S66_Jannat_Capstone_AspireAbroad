const { getTrackingSummary } = require('./applicationTracking');

const UNIVERSITY_CALL_STATUSES = [
  'pending',
  'to_call',
  'called',
  'in_progress',
  'offer_received',
  'selected',
  'rejected',
];

const UNIVERSITY_STATUS_LABELS = {
  pending: 'Not Called Yet',
  to_call: 'To Call',
  called: 'Call Done',
  in_progress: 'Under Review',
  offer_received: 'Offer Letter Received',
  selected: 'Selected',
  rejected: 'Rejected',
};

const isStudyVisaUser = (user) => user?.visaType === 'Study Visa';

const universityKey = (college) =>
  `${String(college?.name || '').trim().toLowerCase()}-${String(college?.degree || '').trim().toLowerCase()}`;

const normalizeUniversities = (user) => {
  if (!user || !Array.isArray(user.shortlistedUniversities)) return false;
  let changed = false;
  let selectedSeen = false;

  user.shortlistedUniversities.forEach((college) => {
    if (!UNIVERSITY_CALL_STATUSES.includes(college.callStatus)) {
      college.callStatus = college.isSelected ? 'selected' : 'pending';
      changed = true;
    }
    if (college.callStatus === 'selected') {
      if (!college.isSelected) {
        college.isSelected = true;
        changed = true;
      }
      if (selectedSeen) {
        college.isSelected = false;
        college.callStatus = 'offer_received';
        college.selectedAt = null;
        changed = true;
      } else {
        selectedSeen = true;
      }
    } else if (college.isSelected) {
      college.isSelected = false;
      changed = true;
    }
    if (college.adminNote == null) {
      college.adminNote = '';
      changed = true;
    }
  });

  return changed;
};

const getSelectedUniversity = (universities = []) =>
  (universities || []).find((c) => c.isSelected || c.callStatus === 'selected') || null;

const applyUniversityStatus = (user, college, status, note) => {
  const now = new Date();
  college.callStatus = status;
  college.callUpdatedAt = now;
  if (typeof note === 'string') college.adminNote = note.trim();

  if (status === 'selected') {
    user.shortlistedUniversities.forEach((other) => {
      if (other !== college && (other.isSelected || other.callStatus === 'selected')) {
        other.isSelected = false;
        other.callStatus = 'offer_received';
        other.selectedAt = null;
        other.callUpdatedAt = now;
        if (!other.offerLetterReceivedAt) other.offerLetterReceivedAt = now;
      }
    });
    college.isSelected = true;
    college.selectedAt = now;
    if (!college.offerLetterReceivedAt) college.offerLetterReceivedAt = now;
  } else {
    college.isSelected = false;
    college.selectedAt = null;
    if (status === 'offer_received' && !college.offerLetterReceivedAt) {
      college.offerLetterReceivedAt = now;
    }
  }
};

const buildVisaSummary = (user, extras = {}) => {
  const tracking = getTrackingSummary(user.steps || []);
  const sortedSteps = [...(user.steps || [])].sort((a, b) => a.order - b.order);
  const completedSteps = sortedSteps.filter(
    (s) => s.status === 'completed' || s.completed
  );
  const documents = extras.documents || null;
  const documentTypes = documents?.documents
    ? Object.entries(documents.documents)
        .filter(([, url]) => Boolean(url))
        .map(([key]) => key.replace(/([A-Z])/g, ' $1').trim())
    : [];
  const appointments = extras.appointments || [];
  const upcomingAppointments = appointments.filter(
    (a) => a.status === 'pending' || a.status === 'confirmed'
  );
  const isStudy = isStudyVisaUser(user);
  const universities = isStudy ? user.shortlistedUniversities || [] : [];
  const selected = getSelectedUniversity(universities);
  const offers = universities.filter((c) => c.callStatus === 'offer_received');
  const rejected = universities.filter((c) => c.callStatus === 'rejected');
  const awaitingCall = universities.filter((c) =>
    ['pending', 'to_call'].includes(c.callStatus)
  );
  const called = universities.filter((c) => c.callStatus === 'called');
  const underReview = universities.filter((c) => c.callStatus === 'in_progress');

  const destination = user.destination || 'your destination';
  const currentStep = tracking.currentStep;

  let headline;
  if (selected) {
    headline = `${selected.name} is confirmed as your selected university (${destination}, ${user.visaType}, ${tracking.percentage}% complete).`;
  } else if (offers.length > 0) {
    headline = `Offer letter received from ${offers.map((c) => c.name).join(', ')} — final university selection is awaited (${destination}, ${tracking.percentage}% complete).`;
  } else if (tracking.isComplete) {
    headline = `Your ${destination} ${user.visaType} application is complete.`;
  } else {
    headline = `Your ${destination} ${user.visaType} application is ${tracking.percentage}% complete${currentStep ? ` — currently at "${currentStep.title}"` : ''}.`;
  }

  const lines = [];
  lines.push(headline);
  lines.push('');
  lines.push(`Overall progress: ${tracking.completedCount} of ${tracking.total} stages completed (${tracking.percentage}%).`);
  if (completedSteps.length > 0) {
    lines.push(
      `Completed so far: ${completedSteps.map((s) => s.title).join(' → ')}.`
    );
  }
  if (currentStep) {
    const currentFull = sortedSteps.find((s) => s.title === currentStep.title);
    lines.push(
      `Current stage: Step ${currentStep.order} — ${currentStep.title}${currentFull?.comment ? ` (${currentFull.comment})` : ''}.`
    );
  } else if (tracking.isComplete) {
    lines.push('All stages are complete. Your visa has been issued — get ready to travel!');
  }

  if (isStudy) {
    lines.push('');
    lines.push('University updates:');
    lines.push(`- ${universities.length} shortlisted ${universities.length === 1 ? 'university' : 'universities'} on your dashboard.`);
    if (selected) {
      lines.push(
        `- Selected university: ${selected.name}${selected.degree ? ` — ${selected.degree}` : ''}${selected.location || selected.country ? ` (${[selected.location, selected.country].filter(Boolean).join(', ')})` : ''}.${selected.offerLetterReceivedAt ? ` Offer letter received on ${new Date(selected.offerLetterReceivedAt).toLocaleDateString()}.` : ''}${selected.selectedAt ? ` Confirmed as selected on ${new Date(selected.selectedAt).toLocaleDateString()}.` : ''}`
      );
      if (selected.adminNote) lines.push(`  Advisor note: ${selected.adminNote}`);
    } else if (offers.length > 0) {
      lines.push(
        `- Offer letter received from: ${offers.map((c) => `${c.name}${c.degree ? ` (${c.degree})` : ''}`).join(', ')}. Please confirm with your advisor which university you would like to finalise.`
      );
    } else {
      lines.push('- No offer letter received yet. Our team is following up with your shortlisted universities.');
    }
    if (awaitingCall.length > 0) {
      lines.push(
        `- Awaiting advisor call: ${awaitingCall.map((c) => c.name).join(', ')}.`
      );
    }
    if (called.length > 0) {
      lines.push(`- Call completed: ${called.map((c) => c.name).join(', ')}.`);
    }
    if (underReview.length > 0) {
      lines.push(`- Application under review: ${underReview.map((c) => c.name).join(', ')}.`);
    }
    if (rejected.length > 0) {
      lines.push(
        `- Rejected: ${rejected.map((c) => c.name).join(', ')}. ${rejected.length === universities.length ? 'All shortlisted universities have responded — please shortlist additional universities so we can keep your options open.' : 'Other options remain active.'}`
      );
    }
  }

  lines.push('');
  lines.push('Documents & appointments:');
  lines.push(
    documentTypes.length > 0
      ? `- Documents submitted (${documentTypes.length}): ${documentTypes.join(', ')}.`
      : '- No documents submitted yet — upload your checklist documents from the Document Vault.'
  );
  lines.push(
    upcomingAppointments.length > 0
      ? `- Next appointment: ${upcomingAppointments.length} upcoming (${upcomingAppointments
          .map((a) => `${a.service} on ${new Date(a.date).toLocaleDateString()} (${a.time})`)
          .join('; ')}).`
      : '- No upcoming appointments scheduled.'
  );

  lines.push('');
  lines.push('What happens next:');
  const nextSteps = [];
  const tuitionStep = sortedSteps.find((s) => s.title === 'Tuition Fee Payment Confirmed');
  const offerStep = sortedSteps.find((s) => s.title === 'University Offer Letter Received');
  if (isStudy && selected && tuitionStep && tuitionStep.status !== 'completed') {
    nextSteps.push(
      'Pay your tuition deposit for your selected university so we can confirm your enrolment and CAS/CoE.'
    );
  } else if (isStudy && offers.length > 0 && !selected) {
    nextSteps.push('Confirm your final university with your advisor so it can be marked as selected on your dashboard.');
  } else if (isStudy && universities.length > 0 && !offers.length && !selected) {
    nextSteps.push('Wait for advisor call updates below — we will mark each university as this progresses, and notify you once an offer letter arrives.');
  } else if (isStudy && universities.length === 0) {
    nextSteps.push('Shortlist universities from the Study pages so our team can start contacting them for you.');
  }
  if (documentTypes.length === 0) {
    nextSteps.push('Upload your pending documents at the earliest to avoid delays in verification.');
  }
  if (currentStep && currentStep.title !== 'Application Submitted') {
    nextSteps.push(`Your immediate milestone is "${currentStep.title}" — keep an eye on this tracker for live updates from your case officer.`);
  }
  if (nextSteps.length === 0) {
    nextSteps.push('Stay in touch with your advisor and watch this tracker — new updates will appear here as soon as they are sent.');
  }
  nextSteps.forEach((step, i) => lines.push(`${i + 1}. ${step}`));

  return {
    headline,
    content: lines.join('\n'),
    generatedAt: new Date(),
  };
};

module.exports = {
  UNIVERSITY_CALL_STATUSES,
  UNIVERSITY_STATUS_LABELS,
  isStudyVisaUser,
  universityKey,
  normalizeUniversities,
  getSelectedUniversity,
  applyUniversityStatus,
  buildVisaSummary,
};
