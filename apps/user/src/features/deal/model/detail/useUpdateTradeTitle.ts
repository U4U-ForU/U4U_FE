"use client";

import { useMutation } from "@tanstack/react-query";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { updateTradeTitle } from "../../api/trade";

export const getUpdateTradeTitleErrorMessage = createErrorMessage({
  status: {
    400: "제목은 1~100자로 입력해주세요.",
    403: "해당 거래를 수정할 권한이 없습니다.",
    404: "거래 게시물을 찾을 수 없습니다.",
    409: "이미 성사되어 수정할 수 없는 거래입니다.",
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "거래 제목 수정에 실패했습니다. 잠시 후 다시 시도해주세요.",
});

export const useUpdateTradeTitle = () =>
  useMutation({ mutationFn: updateTradeTitle });
