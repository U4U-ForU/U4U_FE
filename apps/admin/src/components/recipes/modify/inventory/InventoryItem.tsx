import type { DragEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ItemCard from "@/src/components/shared/ItemCard";
import { ITEM_DRAG_TYPE, type SlotItem } from "../shared/dragType";
import { prefetchItemDetail } from "@/src/hooks/item/useGetItemDetail";

interface InventoryItemProps {
  item: SlotItem;
  onSelect: (item: SlotItem) => void;
}

export default function InventoryItem({ item, onSelect }: InventoryItemProps) {
  const queryClient = useQueryClient();

  const prefetch = () => {
    if (item.itemId) prefetchItemDetail(queryClient, item.itemId);
  };

  return (
    <ItemCard
      name={item.name}
      imageUrl={item.imageUrl}
      imageSize={68}
      width={92}
      height={103}
      draggable
      onMouseEnter={prefetch}
      onFocus={prefetch}
      onDragStart={(e: DragEvent<HTMLButtonElement>) => {
        prefetch();
        e.dataTransfer.setData(ITEM_DRAG_TYPE, JSON.stringify(item));
        e.dataTransfer.effectAllowed = "copy";
      }}
      onClick={() => onSelect(item)}
      aria-label={`재료 ${item.name} 추가`}
    />
  );
}
