import type { ApiResponse } from '../types/Api';
import { getErrorMessage } from '../util/getErrorMessage';
import { UserSchema, GetUserIdSchema, type User, type GetUserId } from '../schema/userSchema'

const API_URL = '/api/users';

export const authRepository = {
  async getCurrentUser(): Promise<ApiResponse<User | null>> {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`Server Error: ${res.statusText}`);
      }

      const data: unknown = await res.json();
      const result = UserSchema.safeParse(data);
      if (!result.success) {
        throw new Error("Invalid response structure from server");
      }

      return {
        data: result.data,
        status: "success",
      };
    } catch (error) {
      return {
        data: null,
        status: "error",
        message: getErrorMessage(error),
      };
    }
  }
}