import { api } from "@/src/shared/api";
import type { RecombineRequestProps, RecombineResponseProps } from "./type";

export const postRecombine = async ({ recipeId }: RecombineRequestProps) => {
  const response = await api.post<RecombineResponseProps>(
    `/api/cauldron/recombine`,
    { recipeId },
  );

  return response.data;
};
