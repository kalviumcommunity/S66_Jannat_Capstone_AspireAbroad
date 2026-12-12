const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/UserController');
const authenticate = require('../middleware/authenticate');
const requireAdmin = require('../middleware/requireAdmin');

router.post('/enroll', enroll);
router.post('/stepIn', login);
router.get('/getUser/:id', authenticate, getUser);
router.get('/user', requireAdmin, getAllUsersWithDetails);
router.put('/users/:userId/steps', requireAdmin, markStep);
router.post('/complete-payment', authenticate, completePaymentStep);
router.post('/users/:userId/shortlist/toggle', authenticate, toggleShortlist);
router.put('/users/:userId/shortlist', authenticate, replaceShortlist);
router.put(
  '/users/:userId/shortlisted/:universityId/status',
  requireAdmin,
  updateUniversityStatus
);
router.delete(
  '/users/:userId/shortlisted/:universityId',
  requireAdmin,
  removeShortlistedUniversity
);
router.post('/users/:userId/visa-summary/generate', requireAdmin, generateVisaSummary);
router.post('/users/:userId/visa-summary/send', requireAdmin, sendVisaSummary);
router.delete('/users/:userId/visa-summary', requireAdmin, deleteVisaSummary);
router.post('/users/:userId/reset-application', requireAdmin, resetUserApplication);
router.delete('/users/:userId', requireAdmin, deleteUserAccount);
router.post('/admin', admin);

module.exports = router;
