import type { DealRoom } from "./types";
import { toPlaceholderItems } from "./dealRooms";

export const MOCK_DEAL_ROOMS: DealRoom[] = [
  {
    id: 1,
    name: "반짝이는별 교환해요",
    items: toPlaceholderItems(7),
    commentCount: 4,
    nickname: "마레마레",
    status: "내 글",
    createdAt: "2026-12-16T14:30:00.000000",
  },
  {
    id: 2,
    name: "구름사탕 구합니다",
    items: toPlaceholderItems(3),
    commentCount: 12,
    nickname: "별가루",
    status: "내 글",
    createdAt: "2026-12-15T09:12:00.000000",
  },
  {
    id: 3,
    name: "달빛조각 나눔",
    items: toPlaceholderItems(5),
    commentCount: 0,
    nickname: "밤하늘",
    status: "내 댓글",
    createdAt: "2026-12-14T21:40:00.000000",
  },
  {
    id: 4,
    name: "무지개리본 일괄 거래",
    items: toPlaceholderItems(12),
    commentCount: 7,
    nickname: "노을유리",
    status: "내 댓글",
    createdAt: "2026-12-13T11:05:00.000000",
  },
  {
    id: 5,
    name: "무지개리본 일괄 거래",
    items: toPlaceholderItems(12),
    commentCount: 7,
    nickname: "노을유리",
    status: "내 댓글",
    createdAt: "2026-12-12T18:22:00.000000",
  },
  {
    id: 6,
    name: "무지개리본 일괄 거래",
    items: toPlaceholderItems(12),
    commentCount: 7,
    nickname: "노을유리",
    status: "내 댓글",
    createdAt: "2026-12-11T08:03:00.000000",
  },
];
