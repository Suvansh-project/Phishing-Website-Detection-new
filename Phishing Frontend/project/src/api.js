const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
export const API_ENDPOINT = `${BASE_URL}/predict`;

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
