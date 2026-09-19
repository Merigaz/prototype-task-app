"use client";

import { useDroppable } from "@dnd-kit/react";

export default function DroppableQuadrant({
  id,
  children,
}: {
  id: string;
  children?: React.ReactNode;
}) {
  const { ref, isDropTarget } = useDroppable({ id });
  return (
    <div ref={ref} className= "w-72 h-72" id={id}>
  {!isDropTarget && "pan"}
      {isDropTarget && children}
    </div>
  );
}
