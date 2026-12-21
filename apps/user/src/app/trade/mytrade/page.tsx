"use client";

import { Global, css } from "@emotion/react";
import styled from "@emotion/styled";
import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
import { listBackQuery } from "@/src/features/trade/model/list/listBackQuery";
import {
  getDeleteTradeErrorMessage,
  useDeleteTrade,
} from "@/src/features/trade/model/detail/useDeleteTrade";
import { isTradeGoneError } from "@/src/features/trade/model/detail/tradeGone";
import { useAcceptTradeComment } from "@/src/features/trade/model/detail/useAcceptTradeComment";
import { useDeleteTradeComment } from "@/src/features/trade/model/detail/useDeleteTradeComment";

export default function MyDetail() {
  return (
    <Suspense>
      <MyTradeDetail />
    </Suspense>
  );
}

function MyTradeDetail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const backQuery = listBackQuery(searchParams);
  const goBack = useBackTo(
    backQuery ? `/trade/list?${backQuery}` : "/trade/list",
  );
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
  const [isCommentDeletedOpen, setIsCommentDeletedOpen] = useState(false);
  const {
    mutate: deleteTrade,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useDeleteTrade();

  const { mutateAsync: acceptTradeComment } = useAcceptTradeComment();
  const { mutateAsync: cancelTradeComment } = useDeleteTradeComment();

  const deleteComment = (commentId: number | string) => {
    if (tradeId === null) {
      return Promise.reject(
        new UserFacingError("거래 정보를 찾을 수 없습니다."),
      );
    }

    return cancelTradeComment({ tradeId, commentId: String(commentId) });
  };

  const acceptComment = (commentId: number | string) => {
    if (tradeId === null) {
      return Promise.reject(
        new UserFacingError("거래 정보를 찾을 수 없습니다."),
      );
    }

    return acceptTradeComment({ tradeId, commentId: String(commentId) });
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
            nickname={trade.data?.authorNickname ?? ""}
            loginId={trade.data?.authorLoginId ?? ""}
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
              onDeleteDone={() => setIsCommentDeletedOpen(true)}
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
              setIsDeleteOpen(false);
              setIsDeletedOpen(true);
            },
            onError: (deleteFailure) => {
              if (!isTradeGoneError(deleteFailure)) return;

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
        isOpen={isCommentDeletedOpen}
        title="삭제되었습니다"
        text="댓글이 사라졌어요"
        onDone={() => setIsCommentDeletedOpen(false)}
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
