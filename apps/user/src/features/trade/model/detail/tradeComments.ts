import { getLoginId } from "@u4u/shared";
import type { TradeCommentSummaryProps } from "../../api/type";
import type { DealComment } from "./types";

export const toDealComments = (
  comments: TradeCommentSummaryProps[],
): DealComment[] => {
  const myLoginId = getLoginId();

  return comments.map((comment) => ({
    id: comment.commentId,
    nickname: comment.authorNickname,
    items: comment.items,
    isMine: myLoginId !== null && comment.authorLoginId === myLoginId,
  }));
};
