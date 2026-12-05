// ============================================================
//  API CONFIGURATION  —  EDIT THIS FILE ONLY
//
//  Replace the placeholder below with the URL of your existing
//  Python backend endpoint that accepts a POST request with a
//  website URL and returns the prediction as JSON.
//
//  Example: 'http://localhost:5000/predict'
// ============================================================
export const API_ENDPOINT = 'http://localhost:5000/predict'; // <-- PLACEHOLDER: put your backend endpoint here

/**
 * Sends the URL to the Python backend and returns its response.
 * Expects the backend to return JSON such as:
 *   { "prediction": "phishing", "confidence": 0.93 }
 * Field names "result", "label", "status", "confidence",
 * "probability" or "score" are also recognised.
 */
export async function scanWebsite(url) {
  const response = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error('The server responded with an error (' + response.status + ').');
  }

  return response.json();
}
