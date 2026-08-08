const express = require("express");
const router = express.Router();
const supabase = require("../config/supabase");

// Create Patient
router.post("/add", async (req, res) => {
  const {
    full_name,
    age,
    gender,
    phone,
    blood_group,
    allergies,
    medical_history,
    medications,
  } = req.body;

  const { data, error } = await supabase
    .from("patients")
    .insert([
      {
        full_name,
        age,
        gender,
        phone,
        blood_group,
        allergies,
        medical_history,
        medications,
      },
    ])
    .select();

  if (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }

  res.status(201).json({
    success: true,
    data,
  });
});

// Get All Patients
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("patients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }

  res.json({
    success: true,
    data,
  });
});

module.exports = router;