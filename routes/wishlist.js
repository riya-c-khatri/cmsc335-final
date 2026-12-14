const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.get("/", (req, res) => res.render("home", { error: "" }));

router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  if (await User.findOne({ username })) return res.render("home", { error: "this username is taken" });
  const user = await User.create({ username, password });
  res.redirect(`/wishlist/${user.id}`);
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (!user) return res.render("home", { error: "wrong username or password" });
  res.redirect(`/wishlist/${user.id}`);
});

router.get("/wishlist/:userId", async (req, res) => {
  const user = await User.findById(req.params.userId);
  res.render("list", { user, isOwner: true });
});

router.post("/wishlist/:userId", async (req, res) => {
  const { item, price, link, image } = req.body;
  await User.findByIdAndUpdate(req.params.userId, { $push: { wishes: { item, price, link, image } } });
  res.redirect(`/wishlist/${req.params.userId}`);
});

router.post("/wishlist/:userId/:wishId/delete", async (req, res) => {
  await User.findByIdAndUpdate(req.params.userId, { $pull: { wishes: { _id: req.params.wishId } } });
  res.redirect(`/wishlist/${req.params.userId}`);
});

router.get("/share/:shareCode", async (req, res) => {
  const user = await User.findOne({ shareCode: req.params.shareCode });
  if (!user) return res.send("wishlist not found");
  res.render("list", { user, isOwner: false });
});

router.post("/share/:shareCode/:wishId", async (req, res) => {
  const user = await User.findOne({ shareCode: req.params.shareCode });
  const wish = user.wishes.id(req.params.wishId);
  wish.done = !wish.done;
  await user.save();
  res.redirect(`/share/${user.shareCode}`);
});

module.exports = router;
