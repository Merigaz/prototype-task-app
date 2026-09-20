import { Tasks } from "../page";
import TaskCard from "./TaskCard";

type Props = {
  Tasks: Tasks[];
};

export default function AllTaskListCard({ Tasks }: Props) {
  return (
    <div
      key={"AQUI TENGO QUE PONER UN IDENTIFICADOR PARA CADA LISTA"}
      className="h-full w-94 bg-cool-white absolute right-0 bottom-0 z-20 task-card-bg"
    >
      {Tasks.map((tasks) => (
        <TaskCard dataCard={tasks} key={tasks.id} />
      ))}
    </div>
  );
}
