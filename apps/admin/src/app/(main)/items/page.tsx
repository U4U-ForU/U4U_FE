"use client";

import styled from "@emotion/styled";
import SearchBar from "@/src/components/shared/SearchBar";
import ItemList from "@/src/components/items/ItemList";
import { useState } from "react";
import useGetItems, {
  getItemsErrorMessage,
} from "@/src/hooks/item/useGetItems";
import { useDebouncedValue } from "@/src/shared/lib/useDebouncedValue";
import DropDown from "@/src/components/shared/DropDown";
import ApprovedModal from "@/src/components/submit/modal/ApprovedModal";
import type { ItemSort } from "@/src/api/Item/type";
import { ITEM_SORT_LABEL, ITEM_SORTS } from "@/src/components/items/itemSort";
import FilterBoxList from "@/src/components/items/FilterBoxList";
import {
  ITEM_STATUS_FILTER_LABEL,
  ITEM_STATUS_FILTERS,
  ITEM_STATUS_LABEL,
  type ItemStatusFilter,
} from "@/src/components/items/itemStatus";

export default function ItemsPage() {
  const [input, setInput] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [status, setStatus] = useState<ItemStatusFilter>("ALL");
  const [sort, setSort] = useState<ItemSort>("APPROVED_AT_DESC");
  const keyword = useDebouncedValue(input.trim());
  const {
    data: items,
    isPending,
    isFetching,
    error,
    refetch,
  } = useGetItems({ sort, keyword: keyword || undefined });
  const filteredItems =
    status === "ALL"
      ? items
      : items?.filter((item) => item.status === status);
  const getStatusCount = (option: ItemStatusFilter) =>
    option === "ALL"
      ? (items?.length ?? 0)
      : (items?.filter((item) => item.status === option).length ?? 0);
  const emptyMessage = keyword
    ? "검색 결과가 없어요"
    : status === "ALL"
      ? "등록된 아이템이 없어요"
      : `${ITEM_STATUS_LABEL[status]}이 없어요`;
  const selectedItem = filteredItems?.find(
    (item) => item.itemId === selectedItemId,
  );

  if (selectedItemId !== null && !selectedItem) {
    setSelectedItemId(null);
  }

  return (
    <div>
      <Top>
        <SearchArea
          input={input}
          onChange={setInput}
          width={750}
          placeholder="아이템 이름 또는 제작자 아이디로 검색하세요"
        />
        <Filter>
          <FilterBoxList
            options={ITEM_STATUS_FILTERS}
            value={status}
            onChange={setStatus}
            getLabel={(option) =>
              `${ITEM_STATUS_FILTER_LABEL[option]} ${getStatusCount(option)}`
            }
          />
          <DropDown
            options={ITEM_SORTS}
            value={sort}
            onChange={setSort}
            getLabel={(option) => ITEM_SORT_LABEL[option]}
          />
        </Filter>
      </Top>
      <ItemList
        items={filteredItems}
        emptyMessage={emptyMessage}
        isLoading={isPending}
        errorMessage={error ? getItemsErrorMessage(error) : ""}
        isFetching={isFetching}
        onRetry={() => refetch()}
        onItemClick={(item) => setSelectedItemId(item.itemId)}
      />

      {selectedItem && (
        <ApprovedModal
          name={selectedItem.name}
          onClose={() => setSelectedItemId(null)}
        />
      )}
    </div>
  );
}

const SearchArea = styled(SearchBar)`
  width: 100%;
  max-width: 750px;
  margin: 48px auto;
`;

const Top = styled.div`
  display: flex;
  width: 100%;
  max-width: 1092px;
  margin: 0 auto 36px;
  padding: 0 16px;
  flex-direction: column;
  align-items: center;
`;

const Filter = styled.div`
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;
