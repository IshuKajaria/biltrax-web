import { apiClient } from "./client";

export type BiltraxRole = "L2" | "L3" | "ADMIN";

export interface AuthUser {
  id: string;
  name: string;
  mobile: string;
  role: BiltraxRole;
}

export interface VerifyOtpResult {
  token: string;
  user: AuthUser;
}

export async function sendOtp(mobile: string): Promise<void> {
  await apiClient.post("/api/auth/otp/send", { mobile });
}

export async function verifyOtp(mobile: string, otp: string): Promise<VerifyOtpResult> {
  const { data } = await apiClient.post<VerifyOtpResult>("/api/auth/otp/verify", { mobile, otp });
  return data;
}
