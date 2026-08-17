const express = require("express");
const bcrypr = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const { loginUser} = require("../controllers/authController");

router.post("/login", loginUser);

module.exports = router;