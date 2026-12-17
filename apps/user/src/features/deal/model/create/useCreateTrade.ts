"use client";

import { useMutation } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { createTrade } from "../../api/trade";

export const getCreateTradeErrorMessage = createErrorMessage({
  status: {
    400: "거래 정보를 다시 확인해주세요.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 게시물 등록에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useCreateTrade = () => useMutation({ mutationFn: createTrade });
