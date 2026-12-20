"use client";

import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import Header from "@/src/shared/ui/Header";
import { Button } from "@u4u/ui";
import RoomDetail from "@/src/features/trade/ui/detail/RoomDetail";
import CommentList from "@/src/features/trade/ui/detail/CommentList";
import CommentInput from "@/src/features/trade/ui/detail/CommentInput";
import ItemPickerSheet from "@/src/entities/item/ui/ItemPickerSheet";
import { SHEET_HALF_HEIGHT_DVH } from "@/src/shared/ui/BottomSheet";
import type { InventoryItem } from "@/src/entities/item/model/types";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { formatDate, useBackTo, UserFacingError } from "@u4u/shared";
import { useSearchParams } from "next/navigation";
import Page from "@/src/shared/ui/PageFrame";
import ResultModal from "@/src/shared/ui/modal/ResultModal";
import ConfirmModal from "@/src/shared/ui/modal/Modal";
import { useQueryClient } from "@tanstack/react-query";
import {
  getInventoryErrorMessage,
  INVENTORY_QUERY_KEY,
  useInventory,
} from "@/src/features/inventory/model/useInventory";
import { toPickerItems } from "@/src/features/inventory/model/pickerItems";
import ListError from "@/src/shared/ui/ListError";
import {
  getTradeDetailErrorMessage,
  tradeDetailQueryKey,
  useTradeDetail,
} from "@/src/features/trade/model/detail/useTradeDetail";
import { toDealComments } from "@/src/features/trade/model/detail/tradeComments";
import { toTradeItems } from "@/src/features/trade/model/tradeItems";
import { MY_COMMENTED_TRADES_QUERY_KEY } from "@/src/features/trade/model/list/useMyCommentedTrades";
import { TRADES_QUERY_KEY } from "@/src/features/trade/model/list/useTrades";
import {
  getCreateTradeCommentErrorMessage,
  useCreateTradeComment,
} from "@/src/features/trade/model/detail/useCreateTradeComment";
import { useDeleteTradeComment } from "@/src/features/trade/model/detail/useDeleteTradeComment";

const MAX_SELECTED_ITEMS = 10;

export default function Detail() {
  return (
    <Suspense>
      <TradeDetail />
    </Suspense>
  );
}

function TradeDetail() {
  const searchParams = useSearchParams();
  const tradeId = searchParams.get("room");
  const trade = useTradeDetail(tradeId);
  const goBack = useBackTo(
    searchParams.get("from") === "inventory" ? "/inventory" : "/trade/list",
  );
  const comments = useMemo(
    () => (trade.data ? toDealComments(trade.data.comments) : []),
    [trade.data],
  );
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isProposing, setIsProposing] = useState(false);
  const [isSheetExpanded, setIsSheetExpanded] = useState(false);
  const [selectedItems, setSelectedItems] = useState<InventoryItem[]>([]);
  const [isSendConfirmOpen, setIsSendConfirmOpen] = useState(false);
  const [isSentOpen, setIsSentOpen] = useState(false);
  const [isCanceledOpen, setIsCanceledOpen] = useState(false);
  const inputRef = useRef<HTMLDivElement>(null);
  const inventory = useInventory();
  const pickerItems = useMemo(
    () => (inventory.data ? toPickerItems(inventory.data) : []),
    [inventory.data],
  );
  const queryClient = useQueryClient();
  const hasProposed = comments.some(({ isMine }) => isMine);
  const {
    mutate: createComment,
    isPending: isSending,
    error: sendError,
    reset: resetSend,
  } = useCreateTradeComment();
  const { mutateAsync: cancelTradeComment } = useDeleteTradeComment();

  useEffect(() => {
    if (!isProposing) return;

    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [isProposing, isSheetOpen, selectedItems.length]);

  const removeItem = (index: number) =>
    setSelectedItems((prev) => prev.filter((_, i) => i !== index));

  const refreshTradeLists = () => {
    queryClient.invalidateQueries({ queryKey: tradeDetailQueryKey(tradeId) });
    queryClient.invalidateQueries({ queryKey: TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
    queryClient.invalidateQueries({
      queryKey: MY_COMMENTED_TRADES_QUERY_KEY,
    });
  };

  const deleteComment = (commentId: number | string) => {
    if (tradeId === null) {
      return Promise.reject(
        new UserFacingError("거래 정보를 찾을 수 없습니다."),
      );
    }

    return cancelTradeComment(
      { tradeId, commentId: String(commentId) },
      { onSuccess: refreshTradeLists },
    );
  };

  const startProposing = () => {
    setIsProposing(true);
    setIsSheetOpen(true);
  };

  const sendProposal = () => {
    setIsSheetOpen(false);
    setIsProposing(false);
    setSelectedItems([]);
    setIsSentOpen(true);
  };

  const addItem = (item: InventoryItem) =>
    setSelectedItems((prev) =>
      prev.length >= MAX_SELECTED_ITEMS ? prev : [...prev, item],
    );

  return (
    <Page>
      <Global styles={dealBackground} />
      <Header title="거래 상세" onBackPress={goBack} />

      <Content $liftedDvh={isSheetOpen ? SHEET_HALF_HEIGHT_DVH : 0}>
        {trade.error && (
          <ListError
            message={getTradeDetailErrorMessage(trade.error)}
            isRetrying={trade.isFetching}
            onRetry={() => trade.refetch()}
            inline
          />
        )}
        {(trade.data || !trade.error) && (
          <RoomDetail
            title={trade.data?.title ?? ""}
            date={formatDate(trade.data?.createdAt)}
            writer={trade.data?.authorNickname ?? ""}
            text=""
            items={trade.data?.items ?? []}
            commentCount={comments.length}
          >
            {isProposing && !isSheetExpanded && (
              <InputAnchor ref={inputRef}>
                <CommentInput
                  items={selectedItems}
                  onOpenPicker={() => setIsSheetOpen(true)}
                  onRemove={isSheetOpen ? removeItem : undefined}
                  onSend={() => setIsSendConfirmOpen(true)}
                />
              </InputAnchor>
            )}
            <CommentList
              comments={comments}
              onDelete={deleteComment}
              onDeleteDone={() => setIsCanceledOpen(true)}
            />
          </RoomDetail>
        )}
      </Content>

      <CreateButton
        text="거래 제안하기"
        disabled={hasProposed}
        fontColor={hasProposed ? "#B3AEAF" : "white"}
        backgroundColor={hasProposed ? "#E0DDDD" : "#FFD0D0"}
        borderColor={hasProposed ? "white" : "#DFAFAF"}
        fontBorderColor={hasProposed ? "none" : "#A75959"}
        boxShadow={false}
        type="button"
        onClick={startProposing}
      />

      <ItemPickerSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        onSelect={addItem}
        selectedItems={selectedItems}
        onExpandedChange={setIsSheetExpanded}
        items={pickerItems}
        errorView={
          inventory.error && (
            <ListError
              message={getInventoryErrorMessage(inventory.error)}
              isRetrying={inventory.isFetching}
              onRetry={() => inventory.refetch()}
              inline
            />
          )
        }
      />

      <ConfirmModal
        isOpen={isSendConfirmOpen}
        type="confirm"
        title={"거래 제안을 정말\n전송하시겠어요?"}
        text="전송한 제안은 수정할 수 없고,"
        text2="삭제만 할 수 있습니다."
        confirmText="전송"
        confirmDisabled={isSending}
        errorMessage={
          sendError ? getCreateTradeCommentErrorMessage(sendError) : ""
        }
        onCancel={() => {
          resetSend();
          setIsSendConfirmOpen(false);
        }}
        onConfirm={() => {
          if (tradeId === null) return;

          createComment(
            { tradeId, items: toTradeItems(selectedItems) },
            {
              onSuccess: () => {
                refreshTradeLists();
                setIsSendConfirmOpen(false);
                sendProposal();
              },
            },
          );
        }}
      />

      <ResultModal
        isOpen={isSentOpen}
        title="전송되었습니다"
        text="거래 제안이 등록되었어요"
        onDone={() => setIsSentOpen(false)}
      />

      <ResultModal
        isOpen={isCanceledOpen}
        title="삭제되었습니다"
        text="댓글이 사라졌어요"
        onDone={() => setIsCanceledOpen(false)}
      />
    </Page>
  );
}

const Content = styled.div<{ $liftedDvh: number }>`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 22px 11px ${({ $liftedDvh }) => $liftedDvh}dvh;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

const InputAnchor = styled.div`
  align-self: stretch;
  scroll-margin-top: 80px;
`;

const CreateButton = styled(Button)`
  margin-top: auto;
  align-self: center;
`;

const dealBackground = css`
  .app-background {
    background-image: url("/img/background/100.png");
  }
`;
