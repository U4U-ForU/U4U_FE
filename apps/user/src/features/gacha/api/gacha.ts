import { api } from "@/src/shared/api";
import type { GachaPullResponseProps } from "./type";

export const pullGacha = async (count: number) => {
  const response = await api.post<GachaPullResponseProps>(`/api/gacha/pull`, {
    count,
  });

  return response.data.results;
};
