export const STEP_STATUSES = ['pending', 'in_progress', 'completed'];

export const STATUS_LABELS = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export const DEFAULT_STEPS = [
  { title: 'Application Submitted', comment: 'Your application has been received.', order: 1 },
  { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2 },
  { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3 },
  { title: 'Background Check', comment: 'Background check is in process.', order: 4 },
  { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 5 },
  { title: 'Payment Completed', comment: 'All required visa fees have been paid successfully.', order: 6 },
  { title: 'Interview Completed', comment: 'You have completed the interview.', order: 7 },
  { title: 'Visa Approved', comment: 'Your visa has been approved!', order: 8 },
  { title: 'Visa Issued', comment: 'Visa is issued and sent to your address.', order: 9 },
];

export const DEFAULT_STEPS_BY_VISA = {
  'Study Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1 },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2 },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3 },
    { title: 'University Offer Letter Received', comment: 'Offer letter (CAS / CoE) received from your university.', order: 4 },
    { title: 'Tuition Fee Payment Confirmed', comment: 'University tuition deposit has been paid and confirmed.', order: 5 },
    { title: 'Background & Genuine Student Check', comment: 'Background verification and genuine-student assessment are in process.', order: 6 },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 7 },
    { title: 'Visa Approved', comment: 'Your study visa has been approved!', order: 8 },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address. Get ready to fly!', order: 9 },
  ],
  'Work Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1 },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2 },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3 },
    { title: 'Job Offer & LMIA Verified', comment: 'Employer job offer and LMIA / sponsorship have been verified.', order: 4 },
    { title: 'Work Permit Application Filed', comment: 'Work permit application filed with the embassy / authority.', order: 5 },
    { title: 'Background Check', comment: 'Background check is in process.', order: 6 },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 7 },
    { title: 'Work Permit Approved', comment: 'Your work permit has been approved!', order: 8 },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address.', order: 9 },
  ],
  'Tourist Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1 },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2 },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3 },
    { title: 'Travel Itinerary Verified', comment: 'Flight, accommodation and travel itinerary documents verified.', order: 4 },
    { title: 'Background Check', comment: 'Background check is in process.', order: 5 },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 6 },
    { title: 'Interview Completed', comment: 'You have completed the interview.', order: 7 },
    { title: 'Visa Approved', comment: 'Your tourist visa has been approved!', order: 8 },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address. Have a great trip!', order: 9 },
  ],
  'Permanent Residence': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1 },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2 },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3 },
    { title: 'Eligibility & Points Assessed', comment: 'CRS / SkillSelect points calculated and your EOI profile created.', order: 4 },
    { title: 'Invitation to Apply Received', comment: 'Invitation to Apply (ITA) received. Complete application to be submitted.', order: 5 },
    { title: 'Medical & PCC Submitted', comment: 'Medical examination and police clearance certificate submitted.', order: 6 },
    { title: 'Final Background Check', comment: 'Final security and background verification are in process.', order: 7 },
    { title: 'Permanent Residency Approved', comment: 'Your permanent residency has been approved!', order: 8 },
    { title: 'Visa Issued', comment: 'PR visa / COPR is issued and sent to your address.', order: 9 },
  ],
};

export const getCanonicalSteps = (visaType) => DEFAULT_STEPS_BY_VISA[visaType] || DEFAULT_STEPS;

export const getStepStatus = (step) => {
  if (step?.status && STEP_STATUSES.includes(step.status)) return step.status;
  return step?.completed ? 'completed' : 'pending';
};

export const normalizeSteps = (steps = [], visaType) => {
  const list = Array.isArray(steps) ? steps : [];
  const canonical = getCanonicalSteps(visaType);
  const used = new Set();

  const normalized = canonical.map((def) => {
    let idx = list.findIndex((s, i) => !used.has(i) && s.order === def.order);
    if (idx === -1) idx = list.findIndex((s, i) => !used.has(i) && s.title === def.title);
    if (idx === -1) {
      const status = def.order === 1 ? 'completed' : 'pending';
      return { ...def, status, completed: status === 'completed' };
    }
    used.add(idx);
    const existing = list[idx];
    const status = getStepStatus(existing);
    return {
      ...existing,
      title: def.title,
      order: def.order,
      comment: existing.title === def.title && existing.comment ? existing.comment : def.comment,
      status,
      completed: status === 'completed',
    };
  });

  const extras = list
    .filter((_, i) => !used.has(i))
    .filter((s) => s.order > canonical.length)
    .map((s) => ({ ...s, status: getStepStatus(s), completed: getStepStatus(s) === 'completed' }));

  return [...normalized, ...extras].sort((a, b) => a.order - b.order);
};

export const getTrackingSummary = (steps = [], visaType) => {
  const normalized = normalizeSteps(steps, visaType);
  const total = normalized.length;
  const completedCount = normalized.filter((s) => s.status === 'completed').length;
  const currentStep =
    normalized.find((s) => s.status === 'in_progress') ||
    normalized.find((s) => s.status !== 'completed') ||
    null;
  return {
    steps: normalized,
    total,
    completedCount,
    percentage: total > 0 ? Math.round((completedCount / total) * 100) : 0,
    isComplete: total > 0 && completedCount === total,
    currentStep,
  };
};

export const UNIVERSITY_CALL_STATUSES = [
  'pending',
  'to_call',
  'called',
  'in_progress',
  'offer_received',
  'selected',
  'rejected',
];

export const UNIVERSITY_STATUS_LABELS = {
  pending: 'Not Called Yet',
  to_call: 'To Call',
  called: 'Call Done',
  in_progress: 'Under Review',
  offer_received: 'Offer Letter Received',
  selected: 'Selected',
  rejected: 'Rejected',
};

export const UNIVERSITY_STATUS_STYLES = {
  pending: 'bg-slate-100 text-slate-700 border border-slate-300',
  to_call: 'bg-sky-100 text-sky-800 border border-sky-300',
  called: 'bg-blue-100 text-blue-800 border border-blue-300',
  in_progress: 'bg-amber-100 text-amber-900 border border-amber-300',
  offer_received: 'bg-violet-100 text-violet-800 border border-violet-300',
  selected: 'bg-emerald-600 text-white border border-emerald-600',
  rejected: 'bg-rose-100 text-rose-700 border border-rose-300',
};

export const getUniversityStatus = (college) =>
  UNIVERSITY_CALL_STATUSES.includes(college?.callStatus)
    ? college.callStatus
    : college?.isSelected
      ? 'selected'
      : 'pending';

export const getSelectedUniversity = (universities = []) =>
  (universities || []).find(
    (c) => c.isSelected || getUniversityStatus(c) === 'selected'
  ) || null;

export const isStudyVisa = (user) => user?.visaType === 'Study Visa';
