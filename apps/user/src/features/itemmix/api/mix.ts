import { api } from "@/src/shared/api";
import type { MixRequestProps, MixResponseProps } from "./type";

export const postMix = async ({ materialItemIds }: MixRequestProps) => {
  const response = await api.post<MixResponseProps>(`/api/cauldron/mix`, {
    materialItemIds,
  });

  return response.data;
};
