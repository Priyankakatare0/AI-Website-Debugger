require("dotenv").config();
const axios = require("axios");

async function getAISolutions(issues, url = "") {
  if (!issues || issues.length === 0) return {};

  const prompt = `
You are a senior Web Developer and Technical SEO expert.

A website (${url}) has the following issues:

${issues.map((i, idx) => `${idx + 1}. ${i}`).join("\n")}

For EACH issue provide:

1. One-line explanation of the problem.
2. Short technical solution with HTML/CSS/JS if applicable.

Rules:
- Keep responses concise.
- No long explanations.
- Max 2–3 lines per issue.

Return ONLY a valid JSON object.

Format:

{
  "Issue name": {
    "problem": "short explanation",
    "solution": "technical fix with code"
  }
}

IMPORTANT:
The response MUST start with { and end with }.
Do not include markdown or any text outside JSON.
`;

  try {
    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "Qwen/Qwen2.5-7B-Instruct",
        messages: [
          {
            role: "system",
            content: "You are a helpful web development and SEO expert."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 1000
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 120000
      }
    );

    let aiText = response.data?.choices?.[0]?.message?.content || "";

    // remove markdown
    aiText = aiText.replace(/```json|```/g, "").trim();

    try {
      return JSON.parse(aiText);
    } catch {
      const jsonMatch = aiText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return { raw_response: aiText, error: "JSON parsing failed" };
    }

  } catch (err) {
    console.error(
      "AI solution error:",
      err.response?.data || err.message
    );
    return { error: "Unable to generate AI solutions." };
  }
}

module.exports = getAISolutions;