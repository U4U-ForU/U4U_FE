import styled from "@emotion/styled";
import Item from "@/src/entities/item/ui/Item";
import type { ItemFilter } from "@/src/entities/item/model/types";
import type { InventoryItemResponse } from "../api/type";
import {
  getItemDetailErrorMessage,
  useItemDetail,
} from "@/src/entities/item/model/useItemDetail";
import { useItemImage } from "@/src/shared/lib/useItemImage";
import { useState } from "react";
import Modal from "@/src/shared/ui/modal/ModalParent";
import ItemModal from "@/src/entities/item/ui/ItemModal";
import { useRouter } from "next/navigation";

interface ItemListProps {
  items: InventoryItemResponse[];
  filter: ItemFilter;
  emptyMessage: string;
}

const getItemCount = (item: InventoryItemResponse, filter: ItemFilter) => {
  if (filter === "보유") return item.availableQuantity;
  if (filter === "예약") return item.reservedQuantity;
  return item.quantity;
};

export default function ItemList({
  items,
  filter,
  emptyMessage,
}: ItemListProps) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const selectedItem = items.find((item) => item.itemId === selectedItemId);

  if (selectedItemId !== null && !selectedItem) {
    setSelectedItemId(null);
  }

  return (
    <>
      <Scroller>
        <ListBox>
          {items.length === 0 ? (
            <EmptyMessage>{emptyMessage}</EmptyMessage>
          ) : (
            items.map((item) => (
              <Item
                key={item.itemId}
                itemName={item.name}
                itemCount={getItemCount(item, filter)}
                imageUrl={item.imageUrl}
                onClick={() => setSelectedItemId(item.itemId)}
              />
            ))
          )}
        </ListBox>
      </Scroller>

      <Modal
        isOpen={Boolean(selectedItem)}
        onClose={() => setSelectedItemId(null)}
      >
        {selectedItem && (
          <SelectedItemModal
            item={selectedItem}
            filter={filter}
            onClose={() => setSelectedItemId(null)}
          />
        )}
      </Modal>
    </>
  );
}

interface SelectedItemModalProps {
  item: InventoryItemResponse;
  filter: ItemFilter;
  onClose: () => void;
}

function SelectedItemModal({ item, filter, onClose }: SelectedItemModalProps) {
  const router = useRouter();
  const { data: detail, isPending, error } = useItemDetail(item.itemId);
  const image = useItemImage(item.imageUrl);

  const isReserved = filter === "예약" || item.availableQuantity === 0;

  let description = detail?.description ?? "";

  if (isPending) {
    description = "불러오는 중입니다";
  } else if (error && !detail) {
    description = getItemDetailErrorMessage(error);
  }

  const goToTrade = () => {
    if (isReserved) {
      router.push("/trade/detail?from=inventory");
      return;
    }

    router.push(
      `/trade/list?from=inventory&filter=${encodeURIComponent(filter)}`,
    );
  };

  return (
    <ItemModal
      onClose={onClose}
      ButtonText={isReserved ? "거래 보러가기" : "거래하러 가기"}
      onButtonClick={goToTrade}
      maker={detail?.creatorLoginId}
      img={image.src}
      onImageError={image.onError}
      itemName={item.name}
      itemCount={getItemCount(item, filter)}
      itemDescription={description}
    />
  );
}

const Scroller = styled.div`
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 12px;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

const EmptyMessage = styled.p`
  grid-column: 1 / -1;
  justify-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  margin: 0;
  color: var(--color-gray-600, #868e96);
  text-align: center;
  white-space: pre-line;
  font-family: Pretendard;
  font-size: var(--typo-body-medium, 16px);
  font-style: normal;
  font-weight: 400;
  line-height: 150%;
`;

const ListBox = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 83px);
  padding: 12px 6px;
  gap: 4px;
  justify-items: center;
  border-radius: var(--radius-md, 12px);
  background: rgba(255, 255, 255, 0.7);
`;
