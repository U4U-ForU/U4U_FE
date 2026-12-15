import { api } from "@/src/shared/api";
import type { CurrencyResponseProps } from "./type";

export const getCurrency = async () => {
  const response = await api.get<CurrencyResponseProps>(`/api/gacha/currency`);

  return response.data.currency;
};
