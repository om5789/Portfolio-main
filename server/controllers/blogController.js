const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
  const blog = await Blog.create(req.body);
  res.json(blog);
};

exports.getBlogs = async (req, res) => {
  res.json(await Blog.find());
};