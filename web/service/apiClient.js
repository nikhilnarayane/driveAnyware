import { Capacitor } from "@capacitor/core";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const SECURE_MOBILE_API_URL = "https://driveanyware-api.onrender.com";
const MOBILE_API_URL =
  Capacitor.getPlatform() === "android"
    ? API_URL.startsWith("http://")
      ? SECURE_MOBILE_API_URL
      : API_URL
    : API_URL;

export async function request(path, token, options = {}) {
  const response = await fetch(MOBILE_API_URL + path, {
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
