import { getJWTToken } from "./auth-service";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiRequest = async (endpoint, options = {}) => {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  const token = await getJWTToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
    },
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "API request failed.");
  }

  return result;
};
