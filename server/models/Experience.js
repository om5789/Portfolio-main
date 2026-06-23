const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
{
company:String,
role:String,
duration:String,
description:String
},
{timestamps:true}
);

module.exports = mongoose.model("Experience", experienceSchema);