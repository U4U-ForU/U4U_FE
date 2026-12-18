import { isAxiosError } from "axios";

const GONE_STATUSES = [404, 409];

export const isTradeGoneError = (error: unknown) =>
  isAxiosError(error) && GONE_STATUSES.includes(error.response?.status ?? 0);
