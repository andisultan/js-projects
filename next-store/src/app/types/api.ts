export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
};

export type ApiError = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};
