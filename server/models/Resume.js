const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
{
filename:String,
path:String
},
{timestamps:true}
);

module.exports = mongoose.model("Resume", resumeSchema);