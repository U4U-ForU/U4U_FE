"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { createErrorMessage, TOO_MANY_REQUESTS_MESSAGE } from "@u4u/shared";
import { CURRENCY_QUERY_KEY } from "@/src/entities/user/model/useCurrency";
import { pullGacha } from "../api/gacha";
import type { GachaDrawCount, GachaItem, GachaStep } from "./types";

export const getGachaPullErrorMessage = createErrorMessage({
  status: {
    429: TOO_MANY_REQUESTS_MESSAGE,
  },
  preferServerMessage: true,
  fallback: "뽑기에 실패했어요. 잠시 후 다시 시도해주세요.",
});

interface DrawResult {
  items: GachaItem[] | null;
  error: unknown;
}

export function useGachaFlow() {
  const queryClient = useQueryClient();
  const [step, setStep] = useState<GachaStep>("ready");
  const [items, setItems] = useState<GachaItem[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const resultRef = useRef<Promise<DrawResult> | null>(null);

  const draw = useCallback(
    (drawCount: GachaDrawCount) => {
      setErrorMessage("");

      resultRef.current = pullGacha(drawCount).then(
        (results) => {
          queryClient.invalidateQueries({ queryKey: CURRENCY_QUERY_KEY });

          return { items: results, error: null };
        },
        (error: unknown) => ({ items: null, error }),
      );

      setStep("drawing");
    },
    [queryClient],
  );

  const finishDrawing = useCallback(async () => {
    const result = await resultRef.current;

    if (!result) return;

    if (result.items === null) {
      setErrorMessage(getGachaPullErrorMessage(result.error));
      setStep("ready");
      return;
    }

    setItems(result.items);
    setStep("beforeResult");
  }, []);

  const showResult = useCallback(() => {
    setStep("result");
  }, []);

  const showAllResult = useCallback(() => {
    setStep("allResult");
  }, []);

  const reset = useCallback(() => {
    resultRef.current = null;
    setItems([]);
    setStep("ready");
  }, []);

  return {
    step,
    items,
    errorMessage,
    draw,
    finishDrawing,
    showResult,
    showAllResult,
    reset,
  };
}
