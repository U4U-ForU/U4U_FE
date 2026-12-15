export type GachaStep =
  "ready" | "drawing" | "beforeResult" | "result" | "allResult";
export type GachaDrawCount = 1 | 10;

export const GACHA_DRAW_COST: Record<GachaDrawCount, number> = {
  1: 2,
  10: 20,
};

export interface GachaItem {
  itemId: string;
  name: string;
  imageUrl: string;
}
