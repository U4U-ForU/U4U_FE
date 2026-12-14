"use client";

import styled from "@emotion/styled";
import { useState } from "react";
import { useGachaFlow } from "@/src/features/gacha/model/useGachaFlow";
import GachaModal from "@/src/features/gacha/ui/modal/Modal";
import GachaReady from "@/src/features/gacha/ui/page/GachaReady";
import GachaGo from "@/src/features/gacha/ui/page/GachaGo";
import GachaBeforeResult from "@/src/features/gacha/ui/page/GachaBeforeResult";
import GachaResult from "@/src/features/gacha/ui/page/GachaResult";
import GachaAllResult from "@/src/features/gacha/ui/page/GachaAllResult";
import Modal from "@/src/shared/ui/modal/ModalParent";
import {
  useAdjustCurrency,
  useCurrency,
} from "@/src/entities/user/model/useCurrency";
import {
  GACHA_DRAW_COST,
  type GachaDrawCount,
} from "@/src/features/gacha/model/types";
import PageFrame from "@/src/shared/ui/PageFrame";

export default function Gacha() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [drawCount, setDrawCount] = useState<GachaDrawCount>(10);
  const { step, items, draw, finishDrawing, showResult, showAllResult, reset } =
    useGachaFlow();
  const currency = useCurrency();
  const adjustCurrency = useAdjustCurrency();

  const confirmDraw = () => {
    const drawCost = GACHA_DRAW_COST[drawCount];

    if (currency < drawCost) return;

    adjustCurrency(-drawCost);
    setIsModalOpen(false);
    draw(drawCount);
  };

  return (
    <Page>
      {step === "ready" && (
        <GachaReady
          onDraw={(selectedDrawCount) => {
            setDrawCount(selectedDrawCount);
            setIsModalOpen(true);
          }}
        />
      )}
      {step === "drawing" && <GachaGo onFinish={finishDrawing} />}
      {step === "beforeResult" && <GachaBeforeResult onFinish={showResult} />}
      {step === "result" && (
        <GachaResult
          items={items}
          onSkip={items.length === 1 ? reset : showAllResult}
        />
      )}
      {step === "allResult" && (
        <GachaAllResult items={items} onComplete={reset} />
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <GachaModal
          drawCount={drawCount}
          onCancel={() => setIsModalOpen(false)}
          onConfirm={confirmDraw}
        />
      </Modal>
    </Page>
  );
}

const Page = styled(PageFrame)`
  padding-bottom: env(safe-area-inset-bottom);
`;
