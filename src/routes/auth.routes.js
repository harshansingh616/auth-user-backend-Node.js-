const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth.controlller");

router.post("/register",auth.registerUser);
router.post("/login",auth.login);

module.exports = router;
