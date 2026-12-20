"use client";

import { useMutation } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { acceptTradeComment } from "../../api/trade";

export const getAcceptTradeCommentErrorMessage = createErrorMessage({
  status: {
    403: "해당 거래를 수락할 권한이 없습니다.",
    404: "거래 제안을 찾을 수 없습니다.",
    409: "이미 성사되었거나 처리할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 수락에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useAcceptTradeComment = () =>
  useMutation({ mutationFn: acceptTradeComment });
