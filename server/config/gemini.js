const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Default model instance for direct imports
const defaultModel = genAI.getGenerativeModel({
  model: "gemini-1.5-flash"
});

/**
 * Execute Gemini content generation with multi-model fallback.
 * Attempts models in order: gemini-2.5-flash, gemini-2.0-flash, gemini-1.5-flash, gemini-1.5-pro
 */
async function generateContentWithFallback(contents) {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey || apiKey.length < 10 || apiKey.startsWith("AQ.")) {
    throw new Error("Invalid or missing GEMINI_API_KEY in environment");
  }

  const modelsToTry = [
    "gemini-1.5-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-pro",
    "gemini-pro"
  ];

  let lastError = null;

  for (const modelName of modelsToTry) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(contents);
      if (result && result.response) {
        const text = result.response.text();
        if (text && text.trim().length > 0) {
          return text;
        }
      }
    } catch (err) {
      lastError = err;
      console.warn(`[Gemini API] Model ${modelName} failed/quota exceeded: ${err.message}`);
    }
  }

  throw lastError || new Error("All Gemini API models failed or quota exceeded");
}

module.exports = defaultModel;
module.exports.genAI = genAI;
module.exports.generateContentWithFallback = generateContentWithFallback;