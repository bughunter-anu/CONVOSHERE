const router = require("express").Router();
const User = require("../models/User.js")

router.post("/login", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) {
    const newUser = new User(req.body);
    await newUser.save();
    return res.json(newUser);
  }
  res.json(user);
});

module.exports = router;
