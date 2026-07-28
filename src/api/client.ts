import axios from "axios";

export const TOKEN_STORAGE_KEY = "biltrax_token";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BILTRAX_API_BASE_URL || "http://localhost:4100",
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function extractErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { error?: string } | undefined;
    return data?.error ?? err.message;
  }
  return "Something went wrong";
}
