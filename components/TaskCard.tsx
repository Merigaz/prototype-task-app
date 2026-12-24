"use client";

import { useDraggable } from "@dnd-kit/react";
import { Tasks } from "../app/matrix/page";

type Props = {
  dataCard: Tasks;
};

export default function TaskCard({ dataCard }: Props) {
  const { ref } = useDraggable({
    id: dataCard.id,
  });

  return (
    <div
      ref={ref}
      className="border-[0.5px] rounded-2xl h-24 w-full gap-2 p-4"
    >
      <h2 className="font-display">{dataCard.title}</h2>
      <p className="font-sans">{dataCard.description}</p>
    </div>
  );
}
