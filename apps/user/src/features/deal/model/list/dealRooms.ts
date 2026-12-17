import type { TradeSummaryResponseProps } from "../../api/type";
import type { DealRoom, DealRoomItem, DealStatus } from "./types";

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
    status,
    createdAt: trade.createdAt,
  }));

// TODO: 거래 상세·제안 아이템을 연동하면 제거
export const toPlaceholderItems = (count: number): DealRoomItem[] =>
  Array.from({ length: count }, (_, index) => ({
    itemId: `${index}`,
    name: "",
    imageUrl: "",
    quantity: 1,
  }));
