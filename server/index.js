require("dns").setDefaultResultOrder("ipv4first");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const patientRoutes = require("./routes/patientRoutes");
const reportRoutes = require("./routes/reportRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const prescriptionRoutes = require("./routes/prescriptionRoutes");
const app = express();
const authRoutes = require("./routes/authRoutes");
// Middleware FIRST
app.use(cors());
app.use(express.json());

// Routes AFTER middleware
app.use("/patients", patientRoutes);
app.use("/reports", reportRoutes);
app.use("/auth", authRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/analysis", analysisRoutes);
app.use("/prescription", prescriptionRoutes);
app.get("/", (req, res) => {
  res.send("MediAI Backend Running 🚀");
});
app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend API is working"
  });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});