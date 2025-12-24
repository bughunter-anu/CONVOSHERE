const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  user: String,
  content: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Post", PostSchema);
