const Blog = require('../models/Blog.model');

const postBlog = async (req, res) => {
  try {
    const { title, country, category, image, para, content, date, link } = req.body;
    if (!image || !para || !link) {
      return res.status(400).json({ message: 'Image, summary, and link are required' });
    }
    const created = await Blog.create({
      title: title || 'Global Immigration Policy Update',
      country: country || 'Global',
      category: category || 'Policy Update',
      image,
      para,
      content: content || para,
      date: date || new Date(),
      link,
    });
    return res.status(201).json({ message: 'Blog created successfully', blog: created });
  } catch (error) {
    console.error('Error creating blog:', error);
    return res.status(500).json({ message: 'Failed to create blog post' });
  }
};

const getBlog = async (req, res) => {
  try {
    const posts = await Blog.find().sort({ date: -1 });
    return res.status(200).json(posts);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return res.status(500).json({ message: 'Failed to fetch blog posts' });
  }
};

module.exports = {
  postBlog,
  getBlog,
};

