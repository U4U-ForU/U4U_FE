"use client";

import styled from "@emotion/styled";
import type { Status } from "../Item/ItemType";
import type {
  SubmitItem,
  SubmitItemDetailApiResponse,
} from "@/src/api/SubmitItem/type";
import { formatDate } from "@u4u/shared";
import RecombItem from "./modalItem/RecombItem";
import SelectBox from "../shared/SelectBox";
import InfoText from "./modalItem/InfoText";
import ItemDetailModal from "./ItemDetailModal";
import ItemTitle from "./modalItem/ItemTitle";
import ItemDescription from "./modalItem/ItemDescription";
import CheckModal from "./CheckModal";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import type { Recipe } from "../../recipes/recipe";
import useDeleteRecipe, {
  getDeleteRecipeErrorMessage,
} from "@/src/hooks/recipe/useDeleteRecipe";

// TODO: 조합법 API 연동 후 실제 제출 시각·작성자로 교체
const RECIPE_PLACEHOLDER = { date: "2026.11.11", userName: "maremare" };

interface RecombModalProps {
  recipe: Recipe | null;
  name?: string;
  status?: Status;
  item?: SubmitItem;
  detail?: SubmitItemDetailApiResponse;
  detailMessage?: string;
  onClose: () => void;
  onDeleted?: () => void;
}

export default function RecombModal({
  recipe,
  name,
  status,
  item,
  detail,
  detailMessage,
  onClose,
  onDeleted,
}: RecombModalProps) {
  const titleId = useId();
  const router = useRouter();
  const [isDeleteCheckOpen, setIsDeleteCheckOpen] = useState(false);
  const deleteRecipe = useDeleteRecipe();

  const closeDeleteCheck = () => {
    deleteRecipe.reset();
    setIsDeleteCheckOpen(false);
  };

  const confirmDelete = () => {
    if (!recipe) return;

    deleteRecipe.mutate(recipe.id, {
      onSuccess: () => {
        setIsDeleteCheckOpen(false);
        (onDeleted ?? onClose)();
      },
    });
  };

  const combinedAt = formatDate(detail?.combinedAt ?? detail?.approvedAt);
  const reviewedText = combinedAt
    ? `아이템 제출 심사완료 ${combinedAt}`
    : "아이템 제출 심사완료";
  const submittedAt = formatDate(detail?.createdAt ?? item?.createdAt);
  const submitter = detail?.submitterLoginId ?? item?.submitterLoginId;

  return (
    <ItemDetailModal
      onClose={onClose}
      labelledBy={titleId}
      subText={status && reviewedText}
      status={status}
      imageUrl={detail?.imageUrl ?? item?.imageUrl ?? recipe?.result.imageUrl}
      overlay={
        isDeleteCheckOpen && (
          <CheckModal
            type="삭제"
            target="조합법"
            subText=""
            isPending={deleteRecipe.isPending}
            errorMessage={
              deleteRecipe.error
                ? getDeleteRecipeErrorMessage(deleteRecipe.error)
                : ""
            }
            onCancel={closeDeleteCheck}
            onConfirm={confirmDelete}
          />
        )
      }
    >
      <Top>
        <ItemTitle id={titleId}>
          {detail?.name ?? name ?? recipe?.result.name}
        </ItemTitle>
        {status && (
          <ItemDescription>
            {detail?.description ?? detailMessage}
          </ItemDescription>
        )}
        {recipe && (
          <ImageWrapper>
            {recipe.ingredients.map((ingredient, idx) => (
              <RecombItem
                key={idx}
                text={ingredient.name}
                imageUrl={ingredient.imageUrl}
              />
            ))}
          </ImageWrapper>
        )}

        {submitter ? (
          <InfoText date={submittedAt} userName={submitter} />
        ) : (
          recipe && (
            <InfoText
              date={RECIPE_PLACEHOLDER.date}
              userName={RECIPE_PLACEHOLDER.userName}
            />
          )
        )}
      </Top>

      {!status && (
        <SelectBoxWrapper>
          {recipe && (
            <SelectBox
              modalType="수정"
              onClick={() => router.push(`/recipes/${recipe.id}/modify`)}
            />
          )}
          <SelectBox
            modalType="삭제"
            onClick={() => setIsDeleteCheckOpen(true)}
          />
        </SelectBoxWrapper>
      )}
    </ItemDetailModal>
  );
}

const Top = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  margin-bottom: 10px;
`;

const SelectBoxWrapper = styled.div`
  display: flex;
  gap: 16px;
`;

const ImageWrapper = styled.div`
  display: flex;
  gap: 32px;
`;
