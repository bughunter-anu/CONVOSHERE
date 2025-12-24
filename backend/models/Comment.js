const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  post_id: String,
  user: String,
  text: String
});

module.exports = mongoose.model("Comment", CommentSchema);
