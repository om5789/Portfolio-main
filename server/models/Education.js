const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
{
college:String,
degree:String,
year:String,
grade:String
},
{timestamps:true}
);

module.exports = mongoose.model("Education", educationSchema);