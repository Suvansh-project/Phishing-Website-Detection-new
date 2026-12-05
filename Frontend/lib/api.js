// ============================================================
// API CONFIGURATION — edit this file to connect your backend
// ============================================================

// >>> API ENDPOINT PLACEHOLDER <<<
// Replace with the URL of your Python backend's prediction route,
// or set NEXT_PUBLIC_API_URL in a .env.local file.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/predict";

// Name of the field your backend expects in the JSON request body.
export const REQUEST_FIELD = "url";

// Values your backend may return that mean "phishing" (case-insensitive).
const PHISHING_VALUES = ["phishing", "malicious", "bad", "unsafe", "1", "-1", "true"];

// Sends the URL to the backend and returns a normalized result.
export async function scanUrl(url) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [REQUEST_FIELD]: url }),
  });

  if (!response.ok) {
    throw new Error(`Server responded with status ${response.status}`);
  }

  const data = await response.json();
  return normalizeResult(data);
}

// Adjust this function if your backend uses different response keys.
function normalizeResult(data) {
  const raw =
    data.prediction ?? data.result ?? data.label ?? data.class ?? data.output;

  if (raw === undefined || raw === null) {
    throw new Error("Backend response did not include a prediction.");
  }

  const isPhishing =
    typeof data.is_phishing === "boolean"
      ? data.is_phishing
      : PHISHING_VALUES.includes(String(raw).trim().toLowerCase());

  const confidence = data.confidence ?? data.probability ?? data.score ?? null;

  return { isPhishing, prediction: String(raw), confidence, raw: data };
}
