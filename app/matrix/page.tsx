"use client";
import { useContext, useState } from "react";
import TasksAPI from "../../utilities/tasks.json";
import MatrixAPI from "../../utilities/matrix.json";
import AllTaskListCard from "../../components/AllTaskListCard";
import { DragDropProvider } from "@dnd-kit/react";
import EisenhowerMatrix from "../../components/EisenhowerMatrix";
type MatrixAPIResponse = {
	status: "success" | "error";
	data: Matrixes[];
};
export type Matrixes = {
	id: string;
	title: string;
	description: string;
	quadrants: Quadrants[];
};
export type Quadrants = {
	id: string;
	title: string;
	quadrant: number;
	matrix: Matrixes[];
	tasks: Tasks[];
};

type TasksAPIResponse = {
	status: "success" | "error";
	data: Tasks[];
};
export type Tasks = {
	id: string;
	index: number;
	title: string;
	description: string;
	status?: string;
	quadrant: string;
};

export default function Home() {
	const [OpenJobList, setOpenJobList] = useState(false);
	const [Tasks, set_Tasks] = useState<Tasks[]>(TasksAPI.data);
	const [Matrixes, set_Matrixes] = useState<Matrixes[]>(MatrixAPI.data);
	const [isDropped, setIsDropped] = useState<Boolean>(false);


	const TaskToQuadrant = (task_Id: string, target_Id: string) => {
		const TaskToMove = Tasks.find((t) => t.id === task_Id);

		if (!TaskToMove) return;

		console.log(TaskToMove, "task to move");

		const targetMatrix = Matrixes.find((m) =>
			m.quadrants.some((q) => q.id === target_Id),
		);

		if (!targetMatrix) return;

		console.log(
			targetMatrix.id,
			"target matrix Id ----",
			targetMatrix.title,
			"target matrix title",
		);
		set_Matrixes((prevMatrix) =>
			prevMatrix.map((matrix) => {
				if (matrix.id !== targetMatrix.id) return matrix;
				return {...matrix,quadrants:
          matrix.quadrants.map (quadrant => {
             if (quadrant.id !== target_Id) return quadrant;
             return {...quadrant, tasks:[...quadrant.tasks, TaskToMove]}
          })
        }
			}),
		);
    console.log (Matrixes, "caca")
	};
	function handleOpenJobList() {
		setOpenJobList(!OpenJobList);
	}

	return (
		<main className="flex-1 relative overflow-hidden">
			<DragDropProvider
				onDragEnd={(event) => {
					if (event.canceled) return;
					const task_Id = event.operation.source?.id as string | undefined;
					const target_Id = event.operation.target?.id as string | undefined;
					if (!task_Id || !target_Id) return;
					if (/quadrant/i.test(target_Id)) {
						TaskToQuadrant(task_Id, target_Id);
					} else {
					}
				}}
			>
				{OpenJobList && <AllTaskListCard Tasks={Tasks} />}
				<EisenhowerMatrix Matrixes={Matrixes} />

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
