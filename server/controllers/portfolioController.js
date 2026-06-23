const Portfolio = require("../models/Portfolio");

exports.getPortfolio = async (req, res) => {
  const data = await Portfolio.findOne();
  res.json(data);
};

exports.updatePortfolio = async (req, res) => {
  let data = await Portfolio.findOne();

  if (!data) {
    data = await Portfolio.create(req.body);
  } else {
    data = await Portfolio.findByIdAndUpdate(data._id, req.body, {
      new: true,
    });
  }

  res.json(data);
};