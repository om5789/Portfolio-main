const Visitor = require("../models/Visitor");

exports.addVisitor = async (req, res) => {
  const v = await Visitor.create({ ip: req.ip });
  res.json(v);
};

exports.getVisitors = async (req, res) => {
  res.json(await Visitor.find());
};