const router = require("express").Router();
const Comment = require("../models/Comment.js");

router.post("/", async (req, res) => {
  const comment = new Comment(req.body);
  await comment.save();
  res.json(comment);
});

module.exports = router;
