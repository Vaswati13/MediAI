const express = require("express");

const router = express.Router();

const doctorUpload = require("../middleware/doctorUpload");

const {
  signup,
  login,
  doctorSignup,
} = require("../controllers/authController");

// =========================
// PATIENT / NORMAL SIGNUP
// =========================
router.post("/signup", signup);

// =========================
// LOGIN
// =========================
router.post("/login", login);

// =========================
// DOCTOR SIGNUP
// =========================
router.post(
  "/doctor-signup",
  doctorUpload.fields([
    {
      name: "qualification_certificate",
      maxCount: 1,
    },
    {
      name: "registration_certificate",
      maxCount: 1,
    },
  ]),
  doctorSignup
);

module.exports = router;