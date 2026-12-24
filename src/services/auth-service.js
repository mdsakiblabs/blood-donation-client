import { authClient } from "@/lib/auth-client";

export const getJWTToken = async () => {
  const { data, error } = await authClient.token();

  if (error) {
    throw new Error(error.message || "Failed to retrieve JWT token.");
  }

  if (!data?.token) {
    throw new Error("JWT token was not returned.");
  }

  return data.token;
};
