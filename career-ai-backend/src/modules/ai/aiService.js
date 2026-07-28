const axios = require("axios");

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`;

// ── helpers ───────────────────────────────────────────────────────────────────

async function callGemini(prompt, retries = 1) {
  try {
    const response = await axios.post(
      `${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );
    const raw = response.data.candidates[0].content.parts[0].text;
    const cleaned = raw
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (err) {
    if (retries > 0) {
      return callGemini(prompt, retries - 1);
    }
    throw new Error("AI returned invalid JSON or API failed: " + err.message);
  }
}

// ── CV Analysis ───────────────────────────────────────────────────────────────

async function analyzeCV(cvContent, targetRole = "Software Developer") {
  return callGemini(`You are a career expert AI. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Analyze this CV for the target role of "${targetRole}" and return a JSON object with EXACTLY these fields:

- skills: array of strings — technical and soft skills found in the CV
- missingSkills: array of strings — skills commonly required for "${targetRole}" but missing from this CV
- level: one of "junior", "mid", or "senior"
- score: integer 0–100 based on technical skills, completeness, experience, and project quality relevant to "${targetRole}"
- recommendedSkills: array of strings — top 5 skills the candidate should learn next to advance toward "${targetRole}"
- recommendedTechnologies: array of strings — key tools, frameworks, or platforms to master for "${targetRole}"
- careerPath: array of strings — suggested career progression steps from the candidate's current level toward "${targetRole}"
- roadmap: array of 6 objects, one per month, each with:
    - month: integer (1 through 6)
    - focus: string — the main theme for that month
    - goals: array of 2–4 strings — specific actionable goals for that month

CV:
${cvContent}`);
}

// ── Interview Questions ───────────────────────────────────────────────────────

async function generateInterviewQuestions(cvContent, targetRole = "Software Developer") {
  return callGemini(`You are a technical interviewer and career coach. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Based on this CV and the target role of "${targetRole}", generate exactly 10 interview questions tailored to this candidate's background.

Return a JSON object with exactly this structure:
{
  "targetRole": "${targetRole}",
  "questions": [
    {
      "category": "string (e.g. Technical, Behavioral, Situational, System Design)",
      "question": "string — the interview question",
      "sampleAnswer": "string — a strong sample answer tailored to this candidate's CV",
      "difficulty": "easy | medium | hard"
    }
  ]
}

Mix technical, behavioral, and situational questions. Make the sample answers reference specific things from the CV where possible.

CV:
${cvContent}`);
}

// ── Cover Letter Generator ────────────────────────────────────────────────────

async function generateCoverLetter(cvContent, jobDescription, applicantName = "") {
  return callGemini(`You are an expert career coach and professional writer. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Write a compelling, professional cover letter for this candidate applying to the job described below.

Return a JSON object with exactly this structure:
{
  "coverLetter": "string — the full cover letter text (use \\n for line breaks)",
  "highlights": ["string — key selling points emphasized in the letter"],
  "tone": "string — description of the tone used (e.g. professional, enthusiastic, confident)"
}

Rules:
- Open with a strong hook that references the specific role
- Highlight 3 matching strengths from the CV that align with the job
- Show genuine enthusiasm for the company/role
- Keep it under 400 words
- End with a confident call to action
${applicantName ? `- Sign off as: ${applicantName}` : ""}

CV:
${cvContent}

Job Description:
${jobDescription}`);
}

// ── CV Section Rewriter ───────────────────────────────────────────────────────

async function rewriteCVSection(sectionText, targetRole = "Software Developer") {
  return callGemini(`You are an expert CV/resume writer and career coach. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Rewrite the following CV section to be more impactful, ATS-friendly, and tailored for the role of "${targetRole}".

Return a JSON object with exactly this structure:
{
  "original": "string — the original text (exactly as provided)",
  "improved": "string — the rewritten version",
  "changes": ["string — specific improvements made"],
  "tips": ["string — additional actionable advice for this section"],
  "impactScore": {
    "before": integer 0–10,
    "after": integer 0–10
  }
}

Improvement guidelines:
- Use strong action verbs
- Quantify achievements where possible (suggest placeholders like [X%] if unknown)
- Use keywords relevant to "${targetRole}"
- Make it concise and scannable
- Ensure ATS compatibility

CV Section:
${sectionText}`);
}

// ── Job Description Matcher ───────────────────────────────────────────────────

async function matchJobDescription(cvContent, jobDescription) {
  return callGemini(`You are a career analyst AI. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Analyze how well this CV matches the provided job description.

Return a JSON object with exactly this structure:
{
  "compatibilityScore": integer 0–100,
  "verdict": "string — one-sentence overall assessment",
  "matchedSkills": ["string — skills/requirements from job description found in CV"],
  "missingSkills": ["string — skills/requirements from job description NOT in CV"],
  "matchedExperience": ["string — experience points that align well"],
  "gaps": ["string — experience gaps that could weaken the application"],
  "recommendation": "string — should they apply? What to do first?",
  "tailoringTips": ["string — specific changes to make the CV more targeted to this job"]
}

CV:
${cvContent}

Job Description:
${jobDescription}`);
}

// ── Career Recommendations ──────────────────────────────────────────────────────

async function generateCareerRecommendations(extractedSkills, missingSkills, experienceLevel, targetRole) {
  return callGemini(`You are a career expert AI. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Based on the candidate's current profile, generate actionable career recommendations for the target role of "${targetRole}".

Candidate Profile:
- Experience Level: ${experienceLevel}
- Current Skills: ${extractedSkills.join(', ')}
- Missing Skills (vs target): ${missingSkills.join(', ')}

Return a JSON object with EXACTLY these fields:
{
  "suggestedSkills": ["string — top skills to learn next, ranked by priority"],
  "recommendedTechnologies": ["string — specific tools, frameworks, or platforms to master"],
  "careerPathProgression": [
    {
      "step": "string — e.g. Junior Developer",
      "description": "string — short description of what this step entails"
    }
  ]
}

Ensure the career path progression starts from their current level (${experienceLevel}) and progresses logically towards or beyond the target role.`);
}

// ── Learning Roadmap ────────────────────────────────────────────────────────────

async function generateLearningRoadmap(missingSkills, experienceLevel, targetRole) {
  return callGemini(`You are a career expert AI. Always respond with valid JSON only — no markdown, no backticks, no extra text.

Based on the candidate's current profile, generate a comprehensive, month-by-month learning roadmap to help them transition to the target role of "${targetRole}".

Candidate Profile:
- Experience Level: ${experienceLevel}
- Missing Skills (to learn): ${missingSkills.join(', ')}

Return a JSON object with EXACTLY these fields:
{
  "steps": [
    {
      "title": "string — clear title for the month's focus",
      "description": "string — detailed description of what to learn and why",
      "month": integer (1, 2, 3...),
      "resources": [
        {
          "title": "string — name of the resource (course, article, tool, project)",
          "type": "course" | "article" | "project" | "docs",
          "url": "string or null — provide a valid URL if you are 100% confident it exists (e.g. standard documentation). DO NOT hallucinate fake URLs. If unsure, set this to null."
        }
      ]
    }
  ]
}

Ensure the roadmap is logically ordered, starting with prerequisites and building up to advanced concepts.`);
}

module.exports = {
  analyzeCV,
  generateInterviewQuestions,
  generateCoverLetter,
  rewriteCVSection,
  matchJobDescription,
  generateCareerRecommendations,
  generateLearningRoadmap
};