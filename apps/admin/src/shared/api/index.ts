import { isAxiosError } from "axios";
import { createApiClient, removeTokens } from "@u4u/shared";
import { isAdminRole } from "../lib/role";
import {
  FORBIDDEN_SESSION_MESSAGE,
  ForbiddenRoleError,
  isForbiddenRoleError,
} from "./forbiddenRole";

const SESSION_INVALID_STATUSES = [400, 401, 404];

const isSessionInvalidStatus = (status?: number) =>
  status !== undefined && SESSION_INVALID_STATUSES.includes(status);

export const isSessionInvalidError = (error: unknown) =>
  isForbiddenRoleError(error) ||
  (isAxiosError(error) && isSessionInvalidStatus(error.response?.status));

export const { api, refreshSession } = createApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  isSessionInvalidStatus,
  validateTokens: (tokens) => {
    if (isAdminRole(tokens.role)) return;

    removeTokens();
    throw new ForbiddenRoleError(FORBIDDEN_SESSION_MESSAGE);
  },
});
