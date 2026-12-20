export type DealStatus = "내 글" | "내 댓글" | "다른 글";

export type DealFilter = "전체" | "내 글" | "내 댓글";

export interface DealRoomItem {
  itemId: string;
  name: string;
  imageUrl: string;
  quantity: number;
}

export interface DealRoom {
  id: number | string;
  name: string;
  items: DealRoomItem[];
  commentCount: number;
  nickname: string;
  authorLoginId: string;
  status: DealStatus;
  createdAt: string;
}
