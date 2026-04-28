const API_URL = import.meta.env.DEV ? "/api/ask" : import.meta.env.VITE_API_URL;
const PLACEHOLDER_URL = "https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/ask";

export async function askFoodSafetyAgent(question) {
  if (!API_URL || API_URL === PLACEHOLDER_URL) {
    throw new Error("Missing VITE_API_URL environment variable");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = await response.json();

  if (typeof data.body === "string") {
    return JSON.parse(data.body);
  }

  return data;
}
