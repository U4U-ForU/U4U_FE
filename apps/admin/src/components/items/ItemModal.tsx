"use client";

import { useId } from "react";
import styled from "@emotion/styled";
import type { ItemResponse } from "@/src/api/Item/type";
import ItemDetailModal from "@/src/components/submit/modal/ItemDetailModal";
import ItemTitle from "@/src/components/submit/modal/modalItem/ItemTitle";
import ItemDescription from "@/src/components/submit/modal/modalItem/ItemDescription";
import SubText from "@/src/components/submit/modal/modalItem/SubText";
import useGetItemDetail, {
  getItemDetailErrorMessage,
} from "@/src/hooks/item/useGetItemDetail";
import { formatDate } from "@/src/shared/lib/formatDate";
import { ITEM_STATUS_LABEL } from "./itemStatus";

interface ItemModalProps {
  item: ItemResponse;
  onClose: () => void;
}

export default function ItemModal({ item, onClose }: ItemModalProps) {
  const titleId = useId();
  const { data: detail, isPending, error } = useGetItemDetail(item.itemId);

  let description = detail?.description ?? "";

  if (isPending) {
    description = "불러오는 중이에요";
  } else if (error && !detail) {
    description = getItemDetailErrorMessage(error);
  }

  return (
    <ItemDetailModal
      onClose={onClose}
      labelledBy={titleId}
      subText={ITEM_STATUS_LABEL[item.status]}
      imageUrl={item.imageUrl}
    >
      <ItemTitle id={titleId}>{item.name}</ItemTitle>
      <ItemDescription>{description}</ItemDescription>
      <Info>
        <SubText text={`${formatDate(item.approvedAt)} 등록됨`} />
        <SubText text={`@${item.creatorLoginId}`} />
      </Info>
    </ItemDetailModal>
  );
}

const Info = styled.div`
  display: flex;
  justify-content: space-between;
`;
