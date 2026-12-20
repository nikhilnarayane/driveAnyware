const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function request(path, token, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...options.headers,
    },
  });
  const result = await response.json();

  if (!response.ok) {
    throw Error(result.error || "Request failed");
  }

  return result;
}
