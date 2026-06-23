const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
{
title:String,
description:String,
technologies:[String],
githubLink:String,
liveLink:String,
image:String
},
{timestamps:true}
);

module.exports = mongoose.model("Project", projectSchema);