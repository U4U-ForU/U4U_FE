"use client";

import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import Header from "@/src/shared/ui/Header";
import RoomDetail from "@/src/features/trade/ui/detail/RoomDetail";
import CommentList from "@/src/features/trade/ui/detail/CommentList";
import { MOCK_COMMENTS } from "@/src/features/trade/model/detail/mockComments";
import PostMenu from "@/src/features/trade/ui/detail/PostMenu";
import Modal from "@/src/shared/ui/modal/Modal";
import { useBackTo } from "@u4u/shared";
import Page from "@/src/shared/ui/PageFrame";
import { MOCK_ROOM_DETAIL } from "@/src/features/trade/model/detail/mockRoomDetail";
import ResultModal from "@/src/shared/ui/modal/ResultModal";
import { MOCK_DEAL_ROOMS } from "@/src/features/trade/model/list/mockRooms";
import { toPlaceholderItems } from "@/src/features/trade/model/list/dealRooms";
import { MY_TRADES_QUERY_KEY } from "@/src/features/trade/model/list/useMyTrades";
import {
  getDeleteTradeErrorMessage,
  useDeleteTrade,
} from "@/src/features/trade/model/detail/useDeleteTrade";
import { isTradeGoneError } from "@/src/features/trade/model/detail/tradeGone";
import { INVENTORY_QUERY_KEY } from "@/src/features/inventory/model/useInventory";

export default function MyDetail() {
  return (
    <Suspense>
      <MyTradeDetail />
    </Suspense>
  );
}

function MyTradeDetail() {
  const goBack = useBackTo("/trade/list");
  const router = useRouter();
  const searchParams = useSearchParams();
  const tradeId = searchParams.get("room");
  const room = MOCK_DEAL_ROOMS.find(({ id }) => id === Number(tradeId));
  const title = room?.name ?? MOCK_ROOM_DETAIL.title;
  const comments = MOCK_COMMENTS;
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeletedOpen, setIsDeletedOpen] = useState(false);
  const [isGoneOpen, setIsGoneOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    mutate: deleteTrade,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useDeleteTrade();

  const refreshTrades = () => {
    queryClient.invalidateQueries({ queryKey: MY_TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
  };

  const deleteComment = () => {};

  const acceptComment = () => {
    router.push("/trade/list");
  };

  return (
    <Page>
      <Global styles={dealBackground} />
      <Header
        title="거래 상세"
        onBackPress={goBack}
        isBackDisabled={isDeleting}
      />

      <Content>
        <RoomDetail
          title={title}
          date={MOCK_ROOM_DETAIL.date}
          writer={room?.nickname ?? MOCK_ROOM_DETAIL.writer}
          text={MOCK_ROOM_DETAIL.text}
          items={room?.items ?? toPlaceholderItems(MOCK_ROOM_DETAIL.itemCount)}
          commentCount={comments.length}
          menu={
            <PostMenu
              onEdit={
                tradeId === null
                  ? undefined
                  : () =>
                      router.push(
                        `/trade/edittitle?room=${tradeId}&title=${encodeURIComponent(title)}`,
                      )
              }
              onDelete={
                tradeId === null ? undefined : () => setIsDeleteOpen(true)
              }
            />
          }
        >
          <CommentList
            comments={comments.map((comment) => ({
              ...comment,
              isMine: false,
            }))}
            onDelete={deleteComment}
            onAccept={acceptComment}
          />
        </RoomDetail>
      </Content>

      <Modal
        title="글 삭제"
        text="정말 글을 삭제하시겠어요?"
        text2="삭제한 글은 복구할 수 없습니다."
        type="warn"
        isOpen={isDeleteOpen}
        confirmDisabled={isDeleting}
        errorMessage={
          deleteError ? getDeleteTradeErrorMessage(deleteError) : ""
        }
        onCancel={() => {
          resetDelete();
          setIsDeleteOpen(false);
        }}
        onConfirm={() => {
          if (tradeId === null) return;

          deleteTrade(tradeId, {
            onSuccess: () => {
              refreshTrades();
              setIsDeleteOpen(false);
              setIsDeletedOpen(true);
            },
            onError: (deleteFailure) => {
              if (!isTradeGoneError(deleteFailure)) return;

              refreshTrades();
              setIsDeleteOpen(false);
              setIsGoneOpen(true);
            },
          });
        }}
      />

      <ResultModal
        isOpen={isDeletedOpen}
        title="삭제되었습니다"
        text="거래 글이 사라졌어요"
        onDone={() => router.push("/trade/list")}
      />

      <ResultModal
        isOpen={isGoneOpen}
        title="이미 처리된 글이에요"
        text="거래 목록으로 돌아갑니다"
        onDone={() => router.push("/trade/list")}
      />
    </Page>
  );
}

const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 22px 11px 0;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

const dealBackground = css`
  .app-background {
    background-image: url("/img/background/100.png");
  }
`;
