const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const model = require("../config/gemini");
const supabase = require("../config/supabase");
const path = require("path");
const fs = require("fs");

router.post("/upload", upload.single("report"), async (req, res) => {
  try {
    const { patient_id, report_name, report_type } = req.body;

    const fileUrl = `/uploads/${req.file.filename}`;

    const { data, error } = await supabase
      .from("reports")
      .insert([
        {
          patient_id,
          report_name,
          report_type,
          file_url: fileUrl,
        },
      ])
      .select();

    if (error) throw error;

    res.json({
      success: true,
      message: "Report uploaded successfully",
      data,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});
router.post("/analyze", async (req, res) => {
  try {
    const { reportText } = req.body;

    const prompt = `
You are an experienced medical AI assistant.

Analyze the following medical report.

Return ONLY valid JSON in this format:

{
  "summary": "",
  "abnormal_values": [
    {
      "test": "",
      "value": "",
      "normal_range": "",
      "risk": ""
    }
  ],
  "medical_terms": [
    {
      "term": "",
      "meaning": ""
    }
  ],
  "diet": [],
  "precautions": [],
  "questions": [],
  "follow_up": "",
  "disclaimer": "This is not a medical diagnosis."
}

Medical Report:
${reportText}
`;

    const result = await model.generateContent(prompt);

    const response = result.response.text();

    res.json({
      success: true,
      response,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});
router.get("/:patient_id", async (req, res) => {
  try {
    const { patient_id } = req.params;

    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("patient_id", patient_id)
      .order("uploaded_at", { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});
router.get("/patient/:patient_id", async (req, res) => {
  try {
    const { patient_id } = req.params;

    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .eq("patient_id", patient_id)
      .order("uploaded_at", { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch report to get file_url for disk cleanup
    const { data: report } = await supabase
      .from("reports")
      .select("*")
      .eq("id", id)
      .single();

    if (report && report.file_url) {
      const filename = report.file_url.split("/").pop();
      const filePath = path.join(__dirname, "../uploads", filename);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (e) {
          console.warn("Could not delete physical file:", e.message);
        }
      }
    }

    const { error } = await supabase
      .from("reports")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

router.get("/download/:filename", (req, res) => {
  const filePath = path.join(__dirname, "../uploads", req.params.filename);
  res.download(filePath);
});

module.exports = router;