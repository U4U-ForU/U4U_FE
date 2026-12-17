export type DealStatus = "내 글" | "내 댓글";

export type DealFilter = "전체" | DealStatus;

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
  status: DealStatus;
  createdAt: string;
}
