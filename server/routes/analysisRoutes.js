const express = require("express");
const router = express.Router();

const {
  analyzeReport,
  analyzeSymptoms,
  compareReports,
  chatWithAI
} = require("../controllers/analysisController");

// Specific routes MUST come before parameterized route /:reportId
router.post("/symptoms", analyzeSymptoms);
router.post("/compare", compareReports);
router.post("/chat", chatWithAI);

// Report ID parameterized route
router.post("/:reportId", analyzeReport);

module.exports = router;