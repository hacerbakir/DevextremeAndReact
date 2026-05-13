export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

export type SortDirection = 'asc' | 'desc';

export interface TableQueryParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortDir?: SortDirection;
  search?: string;
  filters?: Record<string, string | string[]>;
}