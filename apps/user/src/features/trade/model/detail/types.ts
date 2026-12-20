import type { DealRoomItem } from "../list/types";

export interface DealComment {
  id: number | string;
  nickname: string;
  items: DealRoomItem[];
  isMine: boolean;
}
