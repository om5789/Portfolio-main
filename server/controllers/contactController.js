const Contact = require("../models/Contact");

exports.addMessage = async (req, res) => {
  const msg = await Contact.create(req.body);
  res.json(msg);
};

exports.getMessages = async (req, res) => {
  res.json(await Contact.find());
};