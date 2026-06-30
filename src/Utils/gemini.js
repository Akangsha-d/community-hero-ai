const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function analyzeIssueImage(base64Image, mimeType = "image/jpeg") {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Image
              }
            },
            {
              text: `You are a civic issue detection AI. Analyze this image and return ONLY a valid JSON object with no markdown, no backticks, no extra text.

Return exactly this structure:
{
  "category": "one of: Pothole, Garbage Dump, Water Leakage, Broken Streetlight, Drainage Issue, Road Damage, Other",
  "severity": "one of: Low, Medium, High, Critical",
  "description": "2-3 sentence description of the issue",
  "department": "one of: Roads Department, Water Supply, Electricity Board, Sanitation, Public Works",
  "priority_score": a number from 1 to 100,
  "safety_risk": true or false,
  "estimated_affected": "estimate like: 10-20 people, entire street, neighborhood"
}`
            }
          ]
        }]
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini API error:", data);
    throw new Error(data.error?.message || "API call failed");
  }

  const text = data.candidates[0].content.parts[0].text.trim();
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function detectDuplicate(newIssue, existingIssues) {
  if (!existingIssues || existingIssues.length === 0) return null;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a duplicate detection AI for a civic issue platform.

New issue: ${JSON.stringify(newIssue)}

Existing open issues: ${JSON.stringify(existingIssues.slice(0, 10))}

Return ONLY a valid JSON object:
{
  "isDuplicate": true or false,
  "matchedIssueId": "id of matched issue or null",
  "confidence": a number from 0 to 1
}`
          }]
        }]
      })
    }
  );

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text.trim();
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function generateResolutionSummary(issue) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Write a short, friendly public resolution summary for this civic issue that was resolved:
Issue: ${issue.category} at ${issue.location}
Description: ${issue.description}
Reported by: ${issue.reporterName}
Resolved after: ${issue.daysToResolve} days

Write 2-3 sentences in simple language. Be positive and transparent.`
          }]
        }]
      })
    }
  );

  const data = await response.json();
  return data.candidates[0].content.parts[0].text.trim();
}