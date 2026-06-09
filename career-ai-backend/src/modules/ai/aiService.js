const axios = require("axios");

async function analyzeCV(cvContent) {
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: `You are a career expert AI. Always respond with valid JSON only, no markdown, no backticks, no extra text.

Analyze this CV and return a JSON object with exactly these fields:
- skills: array of strings (technical and soft skills found)
- missingSkills: array of strings (missing skills for a frontend developer)
- level: one of "junior", "mid", or "senior"
- score: a number from 0 to 100 based on technical skills, completeness, experience, and project quality

CV:
${cvContent}`
            }
          ]
        }
      ]
    }
  );

  const raw = response.data.candidates[0].content.parts[0].text;

  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("AI returned invalid JSON: " + raw);
  }
}

module.exports = { analyzeCV };