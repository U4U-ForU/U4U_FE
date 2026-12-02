import ItemCard from "@/src/components/shared/ItemCard";

interface ItemProps {
  name: string;
  imageUrl: string;
  onClick: () => void;
}

export default function Item({ name, imageUrl, onClick }: ItemProps) {
  return (
    <ItemCard
      name={name}
      imageUrl={imageUrl}
      imageSize={136}
      width={160}
      height={197}
      onClick={onClick}
    />
  );
}
