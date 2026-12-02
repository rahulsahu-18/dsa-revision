
import type { Problem, ApiResponse } from "../types/problem";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/problems";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

export const problemApi = {
  getToday: async () => {
    const result = await request<ApiResponse<Problem[]>>("/today");
    return result.data;
  },

  getCompleted: async () => {
    const result = await request<ApiResponse<Problem[]>>("/completed");
    return result.data;
  },

  create: async (data: { title: string; link: string }) => {
    return request<ApiResponse<Problem>>("/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  complete: async (id: string) => {
    return request<ApiResponse<Problem>>(`/${id}/complete`, {
      method: "PATCH",
    });
  },

  moveToNextDay: async (id: string) => {
    return request<ApiResponse<Problem>>(`/${id}/next-day`, {
      method: "PATCH",
    });
  },
};
