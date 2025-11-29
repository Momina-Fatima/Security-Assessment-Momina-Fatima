const express = require("express");
const router = express.Router();
const { ensureAuthenticated } = require("../middleware/auth");

router.get("/", (req, res) => res.redirect("/login"));

router.get("/login", (req, res) => {
  res.render("login", { error: null, title: "Login" });
});

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  res.render("dashboard", { user: req.user, title: "Dashboard" });
});

router.get("/profile", ensureAuthenticated, (req, res) => {
  res.render("profile", { user: req.user, title: "Profile" });
});

module.exports = router;