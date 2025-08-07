const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// 👇 REPLACE with your actual Chrome Extension ID
app.use(cors({
  origin: 'chrome-extension://eekjmlbjhgammhkmopodoookbclpeoaj' // 👈 Your extension ID here
}));

app.use(express.json());

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

console.log("Gemini API Key:", GEMINI_API_KEY ? "✅ Loaded" : "❌ MISSING");
console.log("Environment check:", {
  NODE_ENV: process.env.NODE_ENV,
  GEMINI_API_KEY_EXISTS: !!GEMINI_API_KEY,
  API_KEY_LENGTH: GEMINI_API_KEY ? GEMINI_API_KEY.length : 0
});

app.post("/api/chat", async (req, res) => {
  const { title, hintType } = req.body;

  console.log("Received request with title:", title, "and hintType:", hintType);

  if (!title) {
    console.log("❌ No title provided");
    return res.status(400).json({
      error: "Title is required",
      details: "Please provide a problem title"
    });
  }

  if (!GEMINI_API_KEY) {
    console.log("❌ GEMINI_API_KEY is missing");
    return res.status(500).json({
      error: "API Key Missing",
      details: "GEMINI_API_KEY environment variable is not set. Please create a .env file in the server directory with your API key."
    });
  }

  try {
    // Generate different structured prompts based on hint type
    let prompt;
    switch (hintType) {
      case "algorithm":
        prompt = `For the DSA problem "${title}", provide a structured algorithmic hint in this exact format:

**Key Algorithm/Technique:**
• [Main algorithm or technique to use]

**Approach:**
• [2-3 bullet points explaining the core approach]

**Time Complexity:** O([complexity])
**Space Complexity:** O([complexity])

Keep it concise and focused on the algorithmic direction without revealing the complete solution.`;
        break;
      case "datastructure":
        prompt = `For the DSA problem "${title}", provide a structured data structure hint in this exact format:

**Recommended Data Structure:**
• [Primary data structure to use]

**Why This Structure:**
• [2-3 bullet points explaining why this structure is optimal]

**Alternative Structures:**
• [1-2 alternative structures if applicable]

**Key Operations:**
• [Main operations you'll need to perform]

Keep it concise and focused on data structure guidance.`;
        break;
      case "edgecase":
        prompt = `For the DSA problem "${title}", provide a structured edge case hint in this exact format:

**Critical Edge Cases:**
• [3-4 most important edge cases to consider]

**Boundary Conditions:**
• [2-3 boundary conditions to test]

**Special Scenarios:**
• [1-2 special input scenarios]

**Test Cases to Consider:**
• [2-3 specific test case examples]

Keep it concise and focused on edge case identification.`;
        break;
      case "concept":
        prompt = `For the DSA problem "${title}", provide a structured conceptual hint in this exact format:

**Core Concept:**
• [Main underlying principle or concept]

**Key Insights:**
• [2-3 bullet points explaining the key insights]

**Common Pitfalls:**
• [1-2 common mistakes to avoid]

**Related Concepts:**
• [1-2 related algorithms or concepts]

Keep it concise and focused on conceptual understanding.`;
        break;
      default:
        prompt = `For the DSA problem "${title}", provide a structured hint in this exact format:

**Main Approach:**
• [Primary approach or technique]

**Key Points:**
• [2-3 bullet points of key insights]

**Complexity:** O([time complexity]) time, O([space complexity]) space

Keep it concise and focused on the core approach.`;
    }

    console.log("🤖 Sending request to Gemini API with hint type:", hintType);
    
    const response = await axios.post(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      contents: [{
        parts: [{ text: prompt }]
      }]
    });

    console.log("✅ Gemini API response received");
    const hint = response.data.candidates[0].content.parts[0].text;
    
    res.json({
      hint: hint,
      problem: title,
      hintType: hintType
    });
  } catch (err) {
    console.error("❌ Gemini API error details:");
    console.error("Error message:", err.message);
    console.error("Response status:", err.response?.status);
    console.error("Response data:", err.response?.data);
    
    const raw = err.response?.data || err.message;
    
    // Return *safe* fallback JSON always
    res.status(500).json({
      error: "Gemini API Error",
      details: typeof raw === "string" ? raw : JSON.stringify(raw),
      message: err.message
    });
  }
});

// Test endpoint to check API key status
app.get("/api/test", (req, res) => {
  res.json({
    apiKeyExists: !!GEMINI_API_KEY,
    apiKeyLength: GEMINI_API_KEY ? GEMINI_API_KEY.length : 0,
    message: GEMINI_API_KEY ? "API key is loaded" : "API key is missing"
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




