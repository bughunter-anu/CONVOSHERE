const router = require("express").Router();
const Post = require("../models/Post.js");

router.post("/", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
});

router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ created_at: -1 });
  res.json(posts);
});

module.exports = router;
