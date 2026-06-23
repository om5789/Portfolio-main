const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
{
name:String,
title:String,
summary:String,
skills:[String],
github:String,
linkedin:String,
email:String,
profileImage:String
},
{timestamps:true}
);

module.exports = mongoose.model("Portfolio", portfolioSchema);