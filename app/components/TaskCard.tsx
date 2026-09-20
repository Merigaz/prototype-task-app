"use client";

import { useDraggable } from "@dnd-kit/react";
import { Tasks } from "../page";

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
      className="text-cool-white border-[0.5px] border-cool-white rounded-2xl h-24 w-full gap-2 p-4"
    >
      <h2 className="font-display">{dataCard.title}</h2>
      <p className="font-sans">{dataCard.description}</p>
    </div>
  );
}
