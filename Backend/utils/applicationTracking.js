const STEP_STATUSES = ['pending', 'in_progress', 'completed'];

const GENERIC_STEPS = [
  { title: 'Application Submitted', comment: 'Your application has been received.', order: 1, completed: true, status: 'completed' },
  { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2, completed: false, status: 'pending' },
  { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3, completed: false, status: 'pending' },
  { title: 'Background Check', comment: 'Background check is in process.', order: 4, completed: false, status: 'pending' },
  { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 5, completed: false, status: 'pending' },
  { title: 'Payment Completed', comment: 'All required visa fees have been paid successfully.', order: 6, completed: false, status: 'pending' },
  { title: 'Interview Completed', comment: 'You have completed the interview.', order: 7, completed: false, status: 'pending' },
  { title: 'Visa Approved', comment: 'Your visa has been approved!', order: 8, completed: false, status: 'pending' },
  { title: 'Visa Issued', comment: 'Visa is issued and sent to your address.', order: 9, completed: false, status: 'pending' },
];

const DEFAULT_STEPS_BY_VISA = {
  'Study Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1, completed: true, status: 'completed' },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2, completed: false, status: 'pending' },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3, completed: false, status: 'pending' },
    { title: 'University Offer Letter Received', comment: 'Offer letter (CAS / CoE) received from your university.', order: 4, completed: false, status: 'pending' },
    { title: 'Tuition Fee Payment Confirmed', comment: 'University tuition deposit has been paid and confirmed.', order: 5, completed: false, status: 'pending' },
    { title: 'Background & Genuine Student Check', comment: 'Background verification and genuine-student assessment are in process.', order: 6, completed: false, status: 'pending' },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 7, completed: false, status: 'pending' },
    { title: 'Visa Approved', comment: 'Your study visa has been approved!', order: 8, completed: false, status: 'pending' },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address. Get ready to fly!', order: 9, completed: false, status: 'pending' },
  ],
  'Work Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1, completed: true, status: 'completed' },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2, completed: false, status: 'pending' },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3, completed: false, status: 'pending' },
    { title: 'Job Offer & LMIA Verified', comment: 'Employer job offer and LMIA / sponsorship have been verified.', order: 4, completed: false, status: 'pending' },
    { title: 'Work Permit Application Filed', comment: 'Work permit application filed with the embassy / authority.', order: 5, completed: false, status: 'pending' },
    { title: 'Background Check', comment: 'Background check is in process.', order: 6, completed: false, status: 'pending' },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 7, completed: false, status: 'pending' },
    { title: 'Work Permit Approved', comment: 'Your work permit has been approved!', order: 8, completed: false, status: 'pending' },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address.', order: 9, completed: false, status: 'pending' },
  ],
  'Tourist Visa': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1, completed: true, status: 'completed' },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2, completed: false, status: 'pending' },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3, completed: false, status: 'pending' },
    { title: 'Travel Itinerary Verified', comment: 'Flight, accommodation and travel itinerary documents verified.', order: 4, completed: false, status: 'pending' },
    { title: 'Background Check', comment: 'Background check is in process.', order: 5, completed: false, status: 'pending' },
    { title: 'Interview Scheduled', comment: 'Interview has been scheduled.', order: 6, completed: false, status: 'pending' },
    { title: 'Interview Completed', comment: 'You have completed the interview.', order: 7, completed: false, status: 'pending' },
    { title: 'Visa Approved', comment: 'Your tourist visa has been approved!', order: 8, completed: false, status: 'pending' },
    { title: 'Visa Issued', comment: 'Visa is issued and sent to your address. Have a great trip!', order: 9, completed: false, status: 'pending' },
  ],
  'Permanent Residence': [
    { title: 'Application Submitted', comment: 'Your application has been received.', order: 1, completed: true, status: 'completed' },
    { title: 'Visa Application Payment', comment: 'Complete your visa consultation & processing fee.', order: 2, completed: false, status: 'pending' },
    { title: 'Documents Verified', comment: 'Documents reviewed by the case officer.', order: 3, completed: false, status: 'pending' },
    { title: 'Eligibility & Points Assessed', comment: 'CRS / SkillSelect points calculated and your EOI profile created.', order: 4, completed: false, status: 'pending' },
    { title: 'Invitation to Apply Received', comment: 'Invitation to Apply (ITA) received. Complete application to be submitted.', order: 5, completed: false, status: 'pending' },
    { title: 'Medical & PCC Submitted', comment: 'Medical examination and police clearance certificate submitted.', order: 6, completed: false, status: 'pending' },
    { title: 'Final Background Check', comment: 'Final security and background verification are in process.', order: 7, completed: false, status: 'pending' },
    { title: 'Permanent Residency Approved', comment: 'Your permanent residency has been approved!', order: 8, completed: false, status: 'pending' },
    { title: 'Visa Issued', comment: 'PR visa / COPR is issued and sent to your address.', order: 9, completed: false, status: 'pending' },
  ],
};

const getCanonicalSteps = (visaType) => DEFAULT_STEPS_BY_VISA[visaType] || GENERIC_STEPS;

const defaultSteps = (visaType) =>
  getCanonicalSteps(visaType).map((step) => ({
    ...step,
    completedAt: step.completed ? new Date() : null,
  }));

const isCompleted = (step) => step?.status === 'completed' || step?.completed === true;

const stepStatusOf = (step) => {
  if (step?.status && STEP_STATUSES.includes(step.status)) return step.status;
  return step?.completed ? 'completed' : 'pending';
};

const syncStep = (step) => {
  const status = stepStatusOf(step);
  step.status = status;
  if (status === 'completed') {
    step.completed = true;
  } else {
    step.completed = false;
    step.completedAt = null;
  }
};

const ensureUserSteps = (user) => {
  if (!user) return false;
  const canonical = getCanonicalSteps(user.visaType);

  if (!Array.isArray(user.steps) || user.steps.length === 0) {
    user.steps = defaultSteps(user.visaType);
    return true;
  }

  let changed = false;
  const used = new Set();

  canonical.forEach((def) => {
    let idx = user.steps.findIndex((s, i) => !used.has(i) && s.order === def.order);
    if (idx === -1) {
      idx = user.steps.findIndex((s, i) => !used.has(i) && s.title === def.title);
    }
    if (idx === -1) {
      user.steps.push({
        ...def,
        completedAt: def.completed ? new Date() : null,
      });
      changed = true;
      return;
    }
    used.add(idx);
    const step = user.steps[idx];
    const titleChanged = step.title !== def.title;
    if (titleChanged) {
      step.title = def.title;
      changed = true;
    }
    if (step.order !== def.order) {
      step.order = def.order;
      changed = true;
    }
    if (!step.comment || titleChanged) {
      if (step.comment !== def.comment) changed = true;
      step.comment = def.comment;
    }

    const before = `${step.status || ''}|${step.completed}|${step.completedAt || ''}`;
    syncStep(step);
    const after = `${step.status || ''}|${step.completed}|${step.completedAt || ''}`;
    if (before !== after) changed = true;
  });

  const sorted = [...user.steps].sort((a, b) => a.order - b.order);
  if (sorted.some((step, i) => step !== user.steps[i])) changed = true;
  user.steps = sorted;

  return changed;
};

const applyStepStatus = (user, step, status) => {
  const now = new Date();
  if (status === 'completed') {
    user.steps.forEach((s) => {
      if (s.order <= step.order) {
        s.status = 'completed';
        s.completed = true;
        if (!s.completedAt) s.completedAt = now;
      }
    });
  } else {
    step.status = status;
    step.completed = false;
    step.completedAt = null;
  }
};

const getTrackingSummary = (steps = []) => {
  const sorted = [...steps].sort((a, b) => a.order - b.order);
  const total = sorted.length;
  const completedCount = sorted.filter(isCompleted).length;
  const current =
    sorted.find((s) => stepStatusOf(s) === 'in_progress') ||
    sorted.find((s) => stepStatusOf(s) !== 'completed') ||
    null;
  return {
    total,
    completedCount,
    percentage: total > 0 ? Math.round((completedCount / total) * 100) : 0,
    isComplete: total > 0 && completedCount === total,
    currentStep: current
      ? { title: current.title, order: current.order, status: stepStatusOf(current) }
      : null,
  };
};

module.exports = {
  STEP_STATUSES,
  DEFAULT_STEPS: GENERIC_STEPS,
  DEFAULT_STEPS_BY_VISA,
  getCanonicalSteps,
  defaultSteps,
  ensureUserSteps,
  applyStepStatus,
  getTrackingSummary,
  stepStatusOf,
  isCompleted,
};
