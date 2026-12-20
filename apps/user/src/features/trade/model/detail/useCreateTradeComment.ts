"use client";

import { useMutation } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { createTradeComment } from "../../api/trade";

export const getCreateTradeCommentErrorMessage = createErrorMessage({
  status: {
    400: "아이템을 1개 이상 10개 이하로 선택해주세요.",
    403: "내 거래에는 제안할 수 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 보낸 제안이 있거나 처리된 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 제안 전송에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useCreateTradeComment = () =>
  useMutation({ mutationFn: createTradeComment });
