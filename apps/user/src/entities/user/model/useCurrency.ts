"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCurrency } from "../api/currency";

export const CURRENCY_QUERY_KEY = ["currency"];

export const useCurrencyQuery = () =>
  useQuery({
    queryKey: CURRENCY_QUERY_KEY,
    queryFn: getCurrency,
    staleTime: Infinity,
  });

export const useCurrency = () => useCurrencyQuery().data ?? 0;

// TODO: 출석 API 연동 후 서버 응답으로 교체
export const useAdjustCurrency = () => {
  const queryClient = useQueryClient();

  return (amount: number) => {
    const current = queryClient.getQueryData<number>(CURRENCY_QUERY_KEY);
    const isFetching =
      queryClient.isFetching({ queryKey: CURRENCY_QUERY_KEY }) > 0;

    if (current === undefined || isFetching) return false;

    queryClient.setQueryData<number>(
      CURRENCY_QUERY_KEY,
      Math.max(current + amount, 0),
    );

    return true;
  };
};
