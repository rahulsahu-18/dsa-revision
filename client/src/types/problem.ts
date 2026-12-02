
export type ProblemStatus = "active" | "completed";

export interface Problem {
  _id: string;
  title: string;
  link: string;
  revisionStage: number;
  status: ProblemStatus;
  nextReviewAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}
