"use client";
import { useContext, useState } from "react";

import AllTaskListCard from "./components/AllTaskListCard";

import { DragDropProvider } from "@dnd-kit/react";
type APIMatrixResponse = {
  status: "success" | "error";
  data: Tasks[];
};
type APITasksResponse = {
  status: "success" | "error";
  data: Tasks[];
};
type Tasks = {
  id: string;
  index: number;
  title: string;
  description: string;
  quadrant: string;
};

export default function Home() {
  const [OpenJobList, setOpenJobList] = useState(false);

  function handleOpenJobList() {
    setOpenJobList(!OpenJobList);
  }

  return (
    <main className="flex-1 relative overflow-hidden">
      <DragDropProvider>
        {OpenJobList && <AllTaskListCard />}

        <button
          type="button"
          onClick={handleOpenJobList}
          className="absolute right-8 bottom-8 size-32 text-black bg-emerald-900 hover:bg-emerald-400 z-40"
        >
          Tareas
        </button>
      </DragDropProvider>
    </main>
  );
}
