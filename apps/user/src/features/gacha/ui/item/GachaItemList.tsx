"use client";

import styled from "@emotion/styled";
import { useState } from "react";
import Modal from "@/src/shared/ui/modal/ModalParent";
import ItemModal from "@/src/entities/item/ui/ItemModal";
import GachaItem from "./GachaItem";
import { useItemImage } from "@/src/shared/lib/useItemImage";
import {
  getItemDetailErrorMessage,
  useItemDetail,
} from "@/src/entities/item/model/useItemDetail";
import type { GachaItem as GachaItemType } from "../../model/types";

interface GachaItemListProps {
  items: GachaItemType[];
}

export default function GachaItemList({ items }: GachaItemListProps) {
  const [selectedItem, setSelectedItem] = useState<GachaItemType | null>(null);
  const selectedImage = useItemImage(selectedItem?.imageUrl);
  const detail = useItemDetail(selectedItem?.itemId ?? null);
  const description = detail.isPending
    ? "불러오는 중입니다"
    : detail.error && !detail.data
      ? getItemDetailErrorMessage(detail.error)
      : (detail.data?.description ?? "");

  return (
    <>
      <Scroller>
        <ListBox>
          {items.map((item, index) => (
            <GachaItem
              key={`${item.itemId}-${index}`}
              itemName={item.name}
              imageUrl={item.imageUrl}
              onClick={() => setSelectedItem(item)}
            />
          ))}
        </ListBox>
      </Scroller>

      <Modal
        isOpen={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
      >
        {selectedItem && (
          <ItemModal
            onClose={() => setSelectedItem(null)}
            onButtonClick={() => setSelectedItem(null)}
            ButtonText="닫기"
            img={selectedImage.src}
            onImageError={selectedImage.onError}
            itemName={selectedItem.name}
            itemDescription={description}
          />
        )}
      </Modal>
    </>
  );
}

const Scroller = styled.div`
  min-height: 0;
  padding: 0 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

const ListBox = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  row-gap: 32px;
  padding: 18px 12px;
  justify-items: center;
  border-radius: var(--radius-md, 12px);
  background: rgba(255, 255, 255, 0.55);
`;
