const express = require("express");

const router = express.Router();

const Visitor = require("../models/Visitor");
const Download = require("../models/Download");
const Contact = require("../models/Contact");
const Project = require("../models/Project");
const Blog = require("../models/Blog");

router.get("/", async(req,res)=>{

const visitors =
await Visitor.countDocuments();

const downloads =
await Download.countDocuments();

const contacts =
await Contact.countDocuments();

const projects =
await Project.countDocuments();

const blogs =
await Blog.countDocuments();

res.json({
visitors,
downloads,
contacts,
projects,
blogs
});

});

module.exports = router;