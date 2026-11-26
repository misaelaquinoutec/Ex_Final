export interface ResourceItem {
  id: number;
  title?: string;
  name?: string;
  author?: string;
  description?: string;
  category?: string;
  type?: string;
  location?: string;
  capacity?: number;
  available?: boolean;
  availableCopies?: number;
  totalCopies?: number;
  status?: string;
}

export interface PaginatedResponse<T = ResourceItem> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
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
  message?: string;
  error?: string;
}
