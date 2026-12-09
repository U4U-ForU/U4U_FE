import axios, { isAxiosError } from "axios";
import {
  getAccessToken,
  getRefreshToken,
  getSessionGeneration,
  removeTokens,
  saveTokens,
  type Tokens,
} from "../lib/tokenStorage";

const SKIP_URLS = ["/api/auth/login", "/api/auth/signup", "/api/auth/refresh"];

const EXPIRED_TOKEN_STATUS = 401;

const REQUEST_TIMEOUT_MS = 15000;

const JSON_HEADERS = { "Content-Type": "application/json" };

const isSkipUrl = (url?: string) =>
  !!url && SKIP_URLS.some((skipUrl) => url.includes(skipUrl));

export class StaleSessionError extends Error {
  constructor() {
    super("재발급 중에 세션이 변경되었습니다.");
    this.name = "StaleSessionError";
  }
}

interface ApiClientOptions {
  baseURL?: string;
  isSessionInvalidStatus: (status: number) => boolean;
  createSessionExpiredError?: () => Error;
  validateTokens?: (tokens: Tokens) => void;
}

export const createApiClient = ({
  baseURL,
  isSessionInvalidStatus,
  createSessionExpiredError,
  validateTokens,
}: ApiClientOptions) => {
  const api = axios.create({
    baseURL,
    timeout: REQUEST_TIMEOUT_MS,
    headers: JSON_HEADERS,
  });

  let currentRefreshPromise: Promise<string> | null = null;

  const refreshTokens = async () => {
    const run = async () => {
      const generationAtStart = getSessionGeneration();
      const refreshToken = getRefreshToken();

      if (!refreshToken) throw new Error("저장된 refreshToken이 없습니다.");

      const response = await axios.post<Tokens>(
        `${baseURL}/api/auth/refresh`,
        { refreshToken },
        { headers: JSON_HEADERS, timeout: REQUEST_TIMEOUT_MS },
      );

      if (getSessionGeneration() !== generationAtStart) {
        throw new StaleSessionError();
      }

      validateTokens?.(response.data);
      saveTokens(response.data);

      return response.data.accessToken;
    };

    if (typeof navigator === "undefined" || !("locks" in navigator)) {
      return run();
    }

    return await navigator.locks.request("token-refresh", run);
  };

  const refreshSession = () => {
    if (!currentRefreshPromise) {
      currentRefreshPromise = refreshTokens().finally(() => {
        currentRefreshPromise = null;
      });
    }

    return currentRefreshPromise;
  };

  api.interceptors.request.use((config) => {
    if (isSkipUrl(config.url)) return config;

    const accessToken = getAccessToken();

    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;

    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const config = error.config;
      const status = error.response?.status;

      if (!config || isSkipUrl(config.url) || status !== EXPIRED_TOKEN_STATUS) {
        return Promise.reject(error);
      }

      const rejectExpired = () =>
        Promise.reject(
          createSessionExpiredError ? createSessionExpiredError() : error,
        );

      if (config._retry) {
        removeTokens();

        return rejectExpired();
      }

      if (!getRefreshToken()) return rejectExpired();

      config._retry = true;

      try {
        const newAccessToken = await refreshSession();

        config.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(config);
      } catch (refreshError) {
        const refreshStatus = isAxiosError(refreshError)
          ? refreshError.response?.status
          : undefined;

        if (
          refreshStatus !== undefined &&
          isSessionInvalidStatus(refreshStatus)
        ) {
          removeTokens();

          if (createSessionExpiredError) {
            return Promise.reject(createSessionExpiredError());
          }
        }

        return Promise.reject(refreshError);
      }
    },
  );

  return { api, refreshSession };
};
