"use client";

import { useMutation } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { deleteTradeComment } from "../../api/trade";

export const getDeleteTradeCommentErrorMessage = createErrorMessage({
  status: {
    403: "해당 제안을 취소할 권한이 없습니다.",
    404: "거래 제안을 찾을 수 없습니다.",
    409: "이미 성사되어 취소할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 제안 취소에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useDeleteTradeComment = () =>
  useMutation({ mutationFn: deleteTradeComment });
