export interface Material {
  id: number;
  title: string;
  author: string;
  category: string;
  availableCopies: number;
  description: string;
}

export type ResourceItem = Material;

export type LoanStatus = 'ACTIVE' | 'RETURNED';

export interface Loan {
  id: number;
  resourceId: number;
  resourceName: string;
  days: number;
  status: LoanStatus;
}

export interface CreateLoanRequest {
  days: number;
}

export interface PaginatedResponse<T = Material> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export interface RegisterResponse {
  id: number;
  name: string;
  email: string;
}

export interface LoginResponse {
  token?: string;
  jwt?: string;
  accessToken?: string;
  access_token?: string;
  data?: {
    token?: string;
    jwt?: string;
    accessToken?: string;
    access_token?: string;
  };
}

export interface ApiErrorResponse {
  code?: string;
  message?: string;
  error?: string;
}
