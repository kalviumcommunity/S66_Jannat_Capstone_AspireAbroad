const User = require('../models/user.model');
const Document = require('../models/documents.model');
const Appointment = require('../models/appointment.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const {
  STEP_STATUSES,
  defaultSteps,
  ensureUserSteps,
  applyStepStatus,
  getTrackingSummary,
} = require('../utils/applicationTracking');
const {
  UNIVERSITY_CALL_STATUSES,
  isStudyVisaUser,
  universityKey,
  normalizeUniversities,
  getSelectedUniversity,
  applyUniversityStatus,
  buildVisaSummary,
} = require('../utils/visaSummary');

const enroll = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      phonenumber,
      countryresidence,
      destination,
      visaType,
      password,
      termsAccepted,
    } = req.body;

    if (!termsAccepted) {
      return res.status(400).json({ message: 'You must agree to the terms and conditions' });
    }
    const userExists = await User.findOne({ email: email?.toLowerCase()?.trim() });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists, Please Login' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const steps = defaultSteps(visaType);

    const newUser = new User({
      firstname,
      lastname,
      email,
      phonenumber,
      countryresidence,
      destination,
      visaType,
      password: hashedPassword,
      termsAccepted,
      steps: steps,
    });
    await newUser.save();

    const safeUser = newUser.toObject();
    delete safeUser.password;

    const token = jwt.sign(
      { userID: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'User Enrolled Successfully',
      newUser: safeUser,
      token,
      userID: newUser._id,
      success: true,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const found = await User.findOne({ email: email.toLowerCase().trim() });
    if (!found) {
      return res.status(400).json({ message: "Email doesn't exist, SignUp first" });
    }
    const isMatch = await bcrypt.compare(password, found.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }
    const token = jwt.sign(
      { userID: found._id, email: found.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: found._id,
        firstname: found.firstname,
        lastname: found.lastname,
        email: found.email,
        destination: found.destination,
        visaType: found.visaType,
      },
      token,
      userID: found._id,
    });
  } catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({ error: error.message || 'Something went wrong.' });
  }
};

const getUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findById(userId)
      .select('-password')
      .populate('appointments')
      .populate('documents');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (ensureUserSteps(user) || normalizeUniversities(user)) {
      await user.save();
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const getAllUsersWithDetails = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .populate('appointments')
      .populate('documents');

    await Promise.all(
      users.map(async (user) => {
        if (ensureUserSteps(user) || normalizeUniversities(user)) {
          await user.save();
        }
      })
    );

    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const markStep = async (req, res) => {
  const { userId } = req.params;
  const { title, status, completed, comment } = req.body;

  let nextStatus = status;
  if (!nextStatus && typeof completed === 'boolean') {
    nextStatus = completed ? 'completed' : 'pending';
  }

  if (!title || !STEP_STATUSES.includes(nextStatus)) {
    return res.status(400).json({
      message: "Please provide 'title' and a valid 'status' (pending | in_progress | completed).",
    });
  }

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    ensureUserSteps(user);

    const step = user.steps.find((s) => s.title === title);
    if (!step) return res.status(404).json({ message: 'Step not found with the given title' });

    applyStepStatus(user, step, nextStatus);
    if (comment) step.comment = comment;

    await user.save();

    return res.status(200).json({
      message: `Step '${title}' marked as ${nextStatus}`,
      updatedStep: step,
      steps: user.steps,
      summary: getTrackingSummary(user.steps),
    });
  } catch (error) {
    console.error('Error updating step:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const completePaymentStep = async (req, res) => {
  try {
    const userId = req.user.userID;
    const { planName, amount } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    ensureUserSteps(user);

    const step = user.steps.find((s) => s.title === 'Visa Application Payment');
    if (step) {
      applyStepStatus(user, step, 'completed');
      step.comment = `Payment confirmed (${planName || 'Visa Consultation'} - ${amount || '$10.00'}).`;
    }
    await user.save();
    return res.status(200).json({
      success: true,
      message: 'Visa Application Payment marked as completed',
      updatedStep: step,
    });
  } catch (error) {
    console.error('Error completing payment step:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const sanitizeCollege = (college = {}) => ({
  name: String(college.name || '').trim(),
  degree: String(college.degree || '').trim(),
  country: String(college.country || ''),
  location: String(college.location || ''),
  image: String(college.image || ''),
  ranking: college.ranking != null ? String(college.ranking) : '',
  level: String(college.level || ''),
  cost: String(college.cost || ''),
  INR: String(college.INR || ''),
  entry: String(college.entry || ''),
  callStatus: UNIVERSITY_CALL_STATUSES.includes(college.callStatus)
    ? college.callStatus
    : 'pending',
  adminNote: String(college.adminNote || ''),
  isSelected: Boolean(college.isSelected) || college.callStatus === 'selected',
  offerLetterReceivedAt: college.offerLetterReceivedAt || null,
  selectedAt: college.selectedAt || null,
  callUpdatedAt: college.callUpdatedAt || null,
  shortlistedAt: college.shortlistedAt || undefined,
});

const collegeKey = (college) => `${college.name}-${college.degree || ''}`;

const toggleShortlist = async (req, res) => {
  const { userId } = req.params;
  const { college } = req.body || {};

  if (!req.user || req.user.userID !== userId) {
    return res.status(403).json({ message: 'You can only update your own shortlist' });
  }
  if (!college?.name) {
    return res.status(400).json({ message: 'College with a name is required' });
  }

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!Array.isArray(user.shortlistedUniversities)) user.shortlistedUniversities = [];

    const clean = sanitizeCollege(college);
    const key = collegeKey(clean);
    const index = user.shortlistedUniversities.findIndex((c) => collegeKey(c) === key);

    let isShortlisted;
    if (index >= 0) {
      user.shortlistedUniversities.splice(index, 1);
      isShortlisted = false;
    } else {
      if (!isStudyVisaUser(user)) {
        return res.status(403).json({
          message: 'Shortlisted universities are only available for Study Visa applicants',
        });
      }
      user.shortlistedUniversities.push(clean);
      isShortlisted = true;
    }

    await user.save();
    return res.status(200).json({
      success: true,
      isShortlisted,
      shortlistedUniversities: user.shortlistedUniversities,
    });
  } catch (error) {
    console.error('Error toggling shortlist:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const replaceShortlist = async (req, res) => {
  const { userId } = req.params;
  const { colleges } = req.body || {};

  if (!req.user || req.user.userID !== userId) {
    return res.status(403).json({ message: 'You can only update your own shortlist' });
  }
  if (!Array.isArray(colleges)) {
    return res.status(400).json({ message: "'colleges' must be an array" });
  }

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const cleaned = colleges
      .map((c) => sanitizeCollege(c))
      .filter((c) => Boolean(c.name));

    if (!isStudyVisaUser(user) && cleaned.length > 0) {
      return res.status(403).json({
        message: 'Shortlisted universities are only available for Study Visa applicants',
      });
    }

    const existingByKey = new Map(
      (user.shortlistedUniversities || []).map((c) => [universityKey(c), c])
    );

    const seen = new Set();
    user.shortlistedUniversities = cleaned
      .map((c) => {
        const previous = existingByKey.get(universityKey(c));
        if (!previous) return c;
        return {
          ...c,
          _id: previous._id,
          shortlistedAt: previous.shortlistedAt,
          callStatus: previous.callStatus || c.callStatus,
          adminNote: previous.adminNote || '',
          isSelected: Boolean(previous.isSelected),
          offerLetterReceivedAt: previous.offerLetterReceivedAt || null,
          selectedAt: previous.selectedAt || null,
          callUpdatedAt: previous.callUpdatedAt || null,
        };
      })
      .filter((c) => {
        const key = collegeKey(c);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

    normalizeUniversities(user);
    await user.save();
    return res.status(200).json({
      success: true,
      shortlistedUniversities: user.shortlistedUniversities,
    });
  } catch (error) {
    console.error('Error replacing shortlist:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const findUniversity = (user, universityId) => {
  if (!Array.isArray(user.shortlistedUniversities)) return null;
  return (
    user.shortlistedUniversities.find((c) => String(c._id) === String(universityId)) || null
  );
};

const updateUniversityStatus = async (req, res) => {
  const { userId, universityId } = req.params;
  const { status, note, adminNote } = req.body || {};
  const nextNote = typeof adminNote === 'string' ? adminNote : note;

  if (!UNIVERSITY_CALL_STATUSES.includes(status)) {
    return res.status(400).json({
      message: `Please provide a valid status (${UNIVERSITY_CALL_STATUSES.join(' | ')}).`,
    });
  }

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (!isStudyVisaUser(user)) {
      return res.status(403).json({
        message: 'University call statuses are only available for Study Visa applicants',
      });
    }

    normalizeUniversities(user);
    const college = findUniversity(user, universityId);
    if (!college) return res.status(404).json({ message: 'Shortlisted university not found' });

    applyUniversityStatus(user, college, status, nextNote);
    await user.save();

    return res.status(200).json({
      success: true,
      message: `University status updated to ${status}`,
      university: college,
      shortlistedUniversities: user.shortlistedUniversities,
      selectedUniversity: getSelectedUniversity(user.shortlistedUniversities),
    });
  } catch (error) {
    console.error('Error updating university status:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const removeShortlistedUniversity = async (req, res) => {
  const { userId, universityId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const college = findUniversity(user, universityId);
    if (!college) return res.status(404).json({ message: 'Shortlisted university not found' });

    user.shortlistedUniversities = user.shortlistedUniversities.filter(
      (c) => String(c._id) !== String(universityId)
    );
    normalizeUniversities(user);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Shortlisted university deleted',
      shortlistedUniversities: user.shortlistedUniversities,
      selectedUniversity: getSelectedUniversity(user.shortlistedUniversities),
    });
  } catch (error) {
    console.error('Error deleting shortlisted university:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const loadUserExtras = async (userId) => {
  const [documents, appointments] = await Promise.all([
    Document.findOne({ user: userId }),
    Appointment.find({ user: userId }).sort({ date: 1 }),
  ]);
  return { documents, appointments };
};

const generateVisaSummary = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    ensureUserSteps(user);
    normalizeUniversities(user);
    const extras = await loadUserExtras(userId);
    const generated = buildVisaSummary(user, extras);

    user.visaSummary = {
      headline: generated.headline,
      content: generated.content,
      status: 'draft',
      generatedBy: 'ai',
      generatedAt: generated.generatedAt,
      sentAt: null,
    };
    if (user.isModified()) await user.save();

    return res.status(200).json({
      success: true,
      message: 'AI visa summary draft generated — send it to make it visible on the user dashboard',
      visaSummary: user.visaSummary,
    });
  } catch (error) {
    console.error('Error generating visa summary:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const sendVisaSummary = async (req, res) => {
  const { userId } = req.params;
  const { content, headline } = req.body || {};
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const finalContent = String(content || user.visaSummary?.content || '').trim();
    if (!finalContent) {
      return res.status(400).json({
        message: 'Generate or write a visa summary before sending it to the user',
      });
    }

    const now = new Date();
    user.visaSummary = {
      headline: String(headline || user.visaSummary?.headline || '').trim(),
      content: finalContent,
      status: 'sent',
      generatedBy: user.visaSummary?.generatedBy || 'ai',
      generatedAt: user.visaSummary?.generatedAt || now,
      sentAt: now,
    };
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Visa summary sent — it is now visible on the user dashboard',
      visaSummary: user.visaSummary,
    });
  } catch (error) {
    console.error('Error sending visa summary:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const deleteVisaSummary = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.visaSummary = {
      headline: '',
      content: '',
      status: 'none',
      generatedBy: 'ai',
      generatedAt: null,
      sentAt: null,
    };
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Visa summary deleted',
      visaSummary: user.visaSummary,
    });
  } catch (error) {
    console.error('Error deleting visa summary:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const resetUserApplication = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await Promise.all([
      Document.deleteMany({ user: userId }),
      Appointment.deleteMany({ user: userId }),
    ]);

    user.steps = defaultSteps(user.visaType);
    user.shortlistedUniversities = [];
    user.visaSummary = {
      headline: '',
      content: '',
      status: 'none',
      generatedBy: 'ai',
      generatedAt: null,
      sentAt: null,
    };
    await user.save();

    return res.status(200).json({
      success: true,
      message:
        'Application data reset — shortlisted universities, visa summary, documents and appointments were cleared. The user will have to start again.',
      steps: user.steps,
      shortlistedUniversities: user.shortlistedUniversities,
      visaSummary: user.visaSummary,
    });
  } catch (error) {
    console.error('Error resetting user application:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const deleteUserAccount = async (req, res) => {
  const { userId } = req.params;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await Promise.all([
      Document.deleteMany({ user: userId }),
      Appointment.deleteMany({ user: userId }),
      User.findByIdAndDelete(userId),
    ]);

    return res.status(200).json({
      success: true,
      message: 'User and all of their application data deleted',
      userId,
    });
  } catch (error) {
    console.error('Error deleting user account:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

const admin = async (req, res) => {
  const { password } = req.body;
  const Password = process.env.PASSWORD;

  try {
    if (password === Password) {
      const adminToken = jwt.sign(
        { role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );
      res.status(200).json({ success: true, message: 'Welcome Admin!', adminToken });
    } else {
      res.status(401).json({ success: false, message: 'Incorrect password' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  enroll,
  login,
  getUser,
  getAllUsersWithDetails,
  markStep,
  completePaymentStep,
  toggleShortlist,
  replaceShortlist,
  updateUniversityStatus,
  removeShortlistedUniversity,
  generateVisaSummary,
  sendVisaSummary,
  deleteVisaSummary,
  resetUserApplication,
  deleteUserAccount,
  admin,
};