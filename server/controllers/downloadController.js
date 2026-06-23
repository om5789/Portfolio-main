const Download = require("../models/Download");

exports.addDownload = async (req, res) => {
  const d = await Download.create({ user: req.body.user });
  res.json(d);
};

exports.getDownloads = async (req, res) => {
  res.json(await Download.find());
};