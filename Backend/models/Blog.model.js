const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    default: 'Global Immigration Policy Update',
  },
  country: {
    type: String,
    default: 'Global',
  },
  category: {
    type: String,
    default: 'Policy Update',
  },
  image: {
    type: String,
    required: true,
  },
  para: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    default: '',
  },
  date: {
    type: Date,
    default: Date.now,
  },
  link: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('blog', BlogSchema);
