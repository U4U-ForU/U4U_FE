"use client";

import { Global, css } from "@emotion/react";
import Header from "@/src/shared/ui/Header";
import ItemFiltering from "@/src/features/inventory/ui/ItemFiltering";
import { useBackTo } from "@/src/shared/lib/useBackTo";
import Page from "@/src/shared/ui/PageFrame";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ITEM_FILTERS } from "@/src/entities/item/model/types";
import {
  getInventoryErrorMessage,
  useInventory,
} from "@/src/features/inventory/model/useInventory";
import EmptyList from "@/src/shared/ui/EmptyList";
import InventoryError from "@/src/features/inventory/ui/InventoryError";

export default function Inventory() {
  return (
    <Suspense>
      <InventoryPage />
    </Suspense>
  );
}

function InventoryPage() {
  const goBack = useBackTo("/main");
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");
  const initialFilter = ITEM_FILTERS.find((item) => item === filter);
  const {
    data: items = [],
    isPending,
    isFetching,
    error,
    refetch,
  } = useInventory();

  return (
    <Page>
      <Global styles={inventoryBackground} />
      <Header title="인벤토리" onBackPress={goBack} />
      {isPending && !error && <EmptyList text="로딩 중입니다" />}
      {error && (
        <InventoryError
          message={getInventoryErrorMessage(error)}
          isRetrying={isFetching}
          onRetry={() => refetch()}
        />
      )}
      {!isPending && !error && (
        <ItemFiltering items={items} initialFilter={initialFilter} />
      )}
    </Page>
  );
}

const inventoryBackground = css`
  .app-background {
    background-image: url("/img/background/100.png");
  }
`;
