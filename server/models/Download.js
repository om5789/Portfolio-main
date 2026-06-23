const mongoose = require("mongoose");

const downloadSchema = new mongoose.Schema(
{
downloadedAt:{
type:Date,
default:Date.now
}
}
);

module.exports = mongoose.model("Download", downloadSchema);