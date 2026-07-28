"use client";

import { useState } from "react";
import { Icon } from "./icons";

type FavoriteButtonProps = Readonly<{
  label: string;
  className?: string;
  selectedClassName?: string;
}>;

export function FavoriteButton({
  label,
  className = "detailHeart",
  selectedClassName = "liked",
}: FavoriteButtonProps) {
  const [selected, setSelected] = useState(false);

  return (
    <button
      type="button"
      className={`${className} ${selected ? selectedClassName : ""}`.trim()}
      onClick={() => setSelected(current => !current)}
      aria-pressed={selected}
      aria-label={`${selected ? "Remove" : "Add"} ${label} ${selected ? "from" : "to"} favorites`}
    >
      <Icon name="heart" />
    </button>
  );
}
