import { authRepository } from "../repositories/authRepository";
import type { ApiResult } from "../types/Api";
import type { User, UserSchema } from "../schema/userSchema";


export const authService = {
  async getCurrentUser(): Promise<ApiResult<User>>{
    try {
      const repoResponse = await authRepository.getCurrentUser();
      if (repoResponse.status === "error" || !repoResponse.data) {
        return {
          success: false,
          error: {
            status: 401,
            message: "User is not authenticated",
            code: "UNAUTHORIZED",
          },
        };
      }

      return {
        success: true,
        data: repoResponse.data,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          status: 500,
          message: "Failed to get current user",
          code: "INTERNAL_SERVER_ERROR",
        },
      };
    }
  }
}