import type { TradeSummaryResponseProps } from "../../api/type";
import type { DealRoom, DealStatus } from "./types";

export const toDealRooms = (
  trades: TradeSummaryResponseProps[],
  status: DealStatus,
): DealRoom[] =>
  trades.map((trade) => ({
    id: trade.tradeId,
    name: trade.title,
    items: trade.items,
    commentCount: trade.commentCount,
    nickname: trade.authorNickname,
    authorLoginId: trade.authorLoginId,
    status,
    createdAt: trade.createdAt,
  }));
