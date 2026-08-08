# 🩺 MediAI — AI-Powered Healthcare Assistant

> Making healthcare reports easier to understand with the power of AI.

MediAI is an AI-powered healthcare assistant designed to help users understand their medical reports, prescriptions, health insights, and follow-up information in a simple and accessible way.

It combines **AI-powered medical analysis, report comparison, prescription decoding, health insights, and an interactive medical assistant** into one platform.

---

## ✨ Features

### 📄 AI Medical Report Analysis
Upload medical reports and get an easy-to-understand AI-generated analysis.

- Understand medical values
- Identify abnormal parameters
- Get simplified explanations
- View important health insights
- Generate questions to discuss with a doctor

### 💊 Prescription Decoder
Upload a prescription and let MediAI help decode:

- Medicine names
- Dosage information
- Medicine timing
- Food-related instructions
- Important precautions

### 📊 Compare Medical Reports
Compare two medical reports to understand how health parameters have changed over time.

- Previous vs current values
- Improved parameters
- Worsened parameters
- Stable parameters
- AI-generated comparison insights

### 🤖 AI Health Assistant
Chat with MediAI about general health-related questions.

The assistant can help explain:

- Medical terminology
- Symptoms
- Reports
- Health-related questions
- Follow-up concerns

> MediAI is designed to provide informational assistance and does not replace professional medical advice.

### 🥗 Health & Diet Suggestions

Get personalized-style health suggestions based on available report information.

### 🩺 Doctor Questions

Generate useful questions that users can discuss with their healthcare provider after understanding their reports.

### 👤 Patient Profile

Users can maintain important information such as:

- Name
- Age
- Gender
- Blood group
- Height
- Weight
- Phone number
- Emergency contact
- Allergies
- Existing conditions

### 🔐 Authentication

MediAI includes authentication and protected application routes using Supabase.

### 🌙 Dark Mode

A responsive light/dark theme is available throughout the application.

### 🔔 Notification Preferences

Users can control notification preferences for:

- Report analysis
- Appointment reminders
- Health tips

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- Lucide React
- React Router

## Backend

- Node.js
- Express.js
- REST APIs
- Multer
- Nodemon

## Database & Authentication

- Supabase
- Supabase Authentication
- Supabase Database

## Artificial Intelligence

- Google Gemini API

## Development Tools

- Git
- GitHub
- VS Code

---

# 📁 Project Structure

```text
MediAI/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── layouts/
│   │   └── pages/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
