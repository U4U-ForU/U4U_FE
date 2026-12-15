"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrency } from "../api/currency";

export const CURRENCY_QUERY_KEY = ["currency"];

export const useCurrency = () => {
  const { data } = useQuery({
    queryKey: CURRENCY_QUERY_KEY,
    queryFn: getCurrency,
    staleTime: Infinity,
  });

  return data ?? 0;
};

// TODO: 뽑기·출석 API 연동 후 서버 응답으로 교체
export const useAdjustCurrency = () => {
  const queryClient = useQueryClient();

  return (amount: number) =>
    queryClient.setQueryData<number>(CURRENCY_QUERY_KEY, (current) =>
      current === undefined ? current : Math.max(current + amount, 0),
    );
};
