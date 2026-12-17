"use client";

import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { deleteTrade } from "../../api/trade";

export const getDeleteTradeErrorMessage = createErrorMessage({
  status: {
    403: "해당 거래를 삭제할 권한이 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 성사되어 삭제할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 게시물 삭제에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

const GONE_STATUSES = [404, 409];

export const isTradeGoneError = (error: unknown) =>
  isAxiosError(error) && GONE_STATUSES.includes(error.response?.status ?? 0);

export const useDeleteTrade = () => useMutation({ mutationFn: deleteTrade });
