import {
  createApiClient,
  SESSION_EXPIRED_MESSAGE,
  UserFacingError,
} from "@u4u/shared";

export const { api } = createApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  isSessionInvalidStatus: (status) => status < 500,
  createSessionExpiredError: () => new UserFacingError(SESSION_EXPIRED_MESSAGE),
});
