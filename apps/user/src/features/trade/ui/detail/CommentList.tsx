import styled from "@emotion/styled";
import Comment from "./Comment";
import type { DealComment } from "../../model/detail/types";

interface CommentListProps {
  comments: DealComment[];
  onDelete: (id: number | string) => void | Promise<unknown>;
  onDeleteDone?: () => void;
  onAccept?: (id: number | string) => void | Promise<unknown>;
  onAcceptDone?: () => void;
}

export default function CommentList({
  comments,
  onDelete,
  onDeleteDone,
  onAccept,
  onAcceptDone,
}: CommentListProps) {
  if (comments.length === 0) return null;

  return (
    <Wrapper>
      {comments.map((comment) => (
        <Comment
          key={comment.id}
          nickname={comment.nickname}
          items={comment.items}
          isMine={comment.isMine}
          onDelete={() => onDelete(comment.id)}
          onDeleteDone={onDeleteDone}
          onAccept={onAccept ? () => onAccept(comment.id) : undefined}
          onAcceptDone={onAcceptDone}
        />
      ))}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-self: stretch;
  gap: 12px;
  margin-top: 20px;
`;
