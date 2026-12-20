"use client";

import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import Header from "@/src/shared/ui/Header";
import RoomDetail from "@/src/features/trade/ui/detail/RoomDetail";
import CommentList from "@/src/features/trade/ui/detail/CommentList";
import PostMenu from "@/src/features/trade/ui/detail/PostMenu";
import Modal from "@/src/shared/ui/modal/Modal";
import { formatDate, getLoginId, useBackTo, UserFacingError } from "@u4u/shared";
import Page from "@/src/shared/ui/PageFrame";
import ResultModal from "@/src/shared/ui/modal/ResultModal";
import ListError from "@/src/shared/ui/ListError";
import {
  getTradeDetailErrorMessage,
  useTradeDetail,
} from "@/src/features/trade/model/detail/useTradeDetail";
import { toDealComments } from "@/src/features/trade/model/detail/tradeComments";
import { MY_TRADES_QUERY_KEY } from "@/src/features/trade/model/list/useMyTrades";
import {
  getDeleteTradeErrorMessage,
  useDeleteTrade,
} from "@/src/features/trade/model/detail/useDeleteTrade";
import { isTradeGoneError } from "@/src/features/trade/model/detail/tradeGone";
import { INVENTORY_QUERY_KEY } from "@/src/features/inventory/model/useInventory";
import { TRADES_QUERY_KEY } from "@/src/features/trade/model/list/useTrades";
import { CURRENCY_QUERY_KEY } from "@/src/entities/user/model/useCurrency";
import { useAcceptTradeComment } from "@/src/features/trade/model/detail/useAcceptTradeComment";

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
  const trade = useTradeDetail(tradeId);
  const title = trade.data?.title ?? "";
  const comments = useMemo(
    () => (trade.data ? toDealComments(trade.data.comments) : []),
    [trade.data],
  );
  const isMyTrade =
    trade.data !== undefined && trade.data.authorLoginId === getLoginId();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeletedOpen, setIsDeletedOpen] = useState(false);
  const [isGoneOpen, setIsGoneOpen] = useState(false);
  const [isAcceptedOpen, setIsAcceptedOpen] = useState(false);
  const queryClient = useQueryClient();
  const {
    mutate: deleteTrade,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useDeleteTrade();

  const { mutateAsync: acceptTradeComment } = useAcceptTradeComment();

  const refreshTrades = () => {
    queryClient.invalidateQueries({ queryKey: TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: MY_TRADES_QUERY_KEY });
    queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
  };

  const deleteComment = () => {};

  const acceptComment = (commentId: number | string) => {
    if (tradeId === null) {
      return Promise.reject(
        new UserFacingError("거래 정보를 찾을 수 없습니다."),
      );
    }

    return acceptTradeComment(
      { tradeId, commentId: String(commentId) },
      {
        onSuccess: () => {
          refreshTrades();
          queryClient.invalidateQueries({ queryKey: CURRENCY_QUERY_KEY });
        },
      },
    );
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
            title={title}
            date={formatDate(trade.data?.createdAt)}
            writer={trade.data?.authorNickname ?? ""}
            text=""
            items={trade.data?.items ?? []}
            commentCount={comments.length}
            menu={
              <PostMenu
                onEdit={
                  tradeId === null || !isMyTrade
                    ? undefined
                    : () =>
                        router.push(
                          `/trade/edittitle?room=${tradeId}&title=${encodeURIComponent(title)}`,
                        )
                }
                onDelete={
                  tradeId === null || !isMyTrade
                    ? undefined
                    : () => setIsDeleteOpen(true)
                }
              />
            }
          >
            <CommentList
              comments={comments}
              onDelete={deleteComment}
              onAccept={isMyTrade ? acceptComment : undefined}
              onAcceptDone={() => setIsAcceptedOpen(true)}
            />
          </RoomDetail>
        )}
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
        isOpen={isAcceptedOpen}
        title="거래 완료!"
        text="인벤토리를 확인해보세요"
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
