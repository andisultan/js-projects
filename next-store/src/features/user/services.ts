import type { ApiResponse } from "@/app/types/api";
import type { User } from "../user/types";
import { dummyUsers } from "../user/dummy";

export function getUsers(): Promise<ApiResponse<User[]>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: "Users retrieved successfully",
        data: dummyUsers,
        meta: {
          total: dummyUsers.length,
          page: 1,
          limit: 10,
          totalPages: 2,
        },
      });
    }, 1000);
  });
}

export function getUserById(id: string): ApiResponse<User | null> {
  const user = dummyUsers.find((item) => item.id === id);

  if (!user) {
    return {
      success: false,
      message: "User not found",
      data: null,
    };
  }

  return {
    success: true,
    message: "User retrieved successfully",
    data: user,
  };
}
