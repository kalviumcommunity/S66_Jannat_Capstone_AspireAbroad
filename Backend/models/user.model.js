const mongoose = require('mongoose');
const stepSchema = new mongoose.Schema({
  title: { type: String, required: true },
  comment: { type: String, required: true },
  order: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed'],
    default: 'pending'
  },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date, default: null }
});

const UNIVERSITY_CALL_STATUSES = [
  'pending',
  'to_call',
  'called',
  'in_progress',
  'offer_received',
  'selected',
  'rejected',
];

const shortlistedUniversitySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  degree: { type: String, default: '', trim: true },
  country: { type: String, default: '' },
  location: { type: String, default: '' },
  image: { type: String, default: '' },
  ranking: { type: String, default: '' },
  level: { type: String, default: '' },
  cost: { type: String, default: '' },
  INR: { type: String, default: '' },
  entry: { type: String, default: '' },
  shortlistedAt: { type: Date, default: Date.now },
  callStatus: {
    type: String,
    enum: UNIVERSITY_CALL_STATUSES,
    default: 'pending',
  },
  adminNote: { type: String, default: '', trim: true },
  isSelected: { type: Boolean, default: false },
  offerLetterReceivedAt: { type: Date, default: null },
  selectedAt: { type: Date, default: null },
  callUpdatedAt: { type: Date, default: null },
});

const visaSummarySchema = new mongoose.Schema(
  {
    headline: { type: String, default: '', trim: true },
    content: { type: String, default: '' },
    status: {
      type: String,
      enum: ['none', 'draft', 'sent'],
      default: 'none',
    },
    generatedBy: { type: String, enum: ['ai', 'admin'], default: 'ai' },
    generatedAt: { type: Date, default: null },
    sentAt: { type: Date, default: null },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    trim: true
  },
  lastname: {
    type: String,
    required: false,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phonenumber: {
    type: Number,
    required: true
  },
  countryresidence: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    enum: ['Australia', 'Canada', 'UK', 'USA'],
    required: true
  },
  visaType: {
    type: String,
    enum: ['Tourist Visa', 'Study Visa', 'Work Visa', 'Permanent Residence'],
    required: true
  },
  password: {
    type: String,
    required: true
  },
  termsAccepted: {
    type: Boolean,
    required: true,
    default: false
  },
  steps: [stepSchema],
  shortlistedUniversities: [shortlistedUniversitySchema],
  visaSummary: { type: visaSummarySchema, default: () => ({}) },
}, {
  timestamps: true, // adds createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});


// Virtual: Appointments related to this user
userSchema.virtual('appointments', {
  ref: 'appointment',
  localField: '_id',
  foreignField: 'user',
  justOne: false
});

// Virtual: Document data associated with this user
userSchema.virtual('documents', {
  ref: 'document',
  localField: '_id',
  foreignField: 'user',
  justOne: true // assuming one document record per user
});


module.exports = mongoose.model('user', userSchema);
module.exports.UNIVERSITY_CALL_STATUSES = UNIVERSITY_CALL_STATUSES;
