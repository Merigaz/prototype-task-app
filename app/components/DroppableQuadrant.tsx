"use client";
import { useDroppable } from "@dnd-kit/react";
import { ReactNode } from "react";
type Props = {
  id: string;
  children?: ReactNode;
};

export default function DroppableQuadrant({ id, children }: Props) {
  const { ref, isDropTarget } = useDroppable({
    id,
  });
  return (
    <div ref={ref} className="w-full h-full">
      {children}
    </div>
  );
}
