export interface GachaPullResultProps {
  itemId: string;
  name: string;
  imageUrl: string;
}

export interface GachaPullResponseProps {
  results: GachaPullResultProps[];
}
