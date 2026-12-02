import KanbanCard from "./KanbanCard";
import { useDroppable } from "@dnd-kit/core";

const taskStatus = [
  { id: "todo", value: "To Do" },
  { id: "in-progress", value: "In Progress" },
  { id: "review", value: "Review" },
  { id: "done", value: "Done" },
];

const KanbanLane = ({
  status,
  tasks,
}: {
  status: { id: string; value: string };
  tasks: any[];
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: status.id });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-lg p-2 shadow-md ${
        isOver ? "bg-blue-50" : "bg-white"
      }`}
    >
      <p className="text-bold text-black">{status.value}</p>
      {tasks
        .filter((task: any) => task.status === status.id)
        .map((task: any) => (
          <KanbanCard key={task.id} task={task} />
        ))}
    </div>
  );
};

const KanbanColumn = ({ task }: { task: any[] }) => (
  <div className="bg-slate-100/70 p-3 min-h-[50vh]">
    <div className="grid grid-cols-4 gap-3 w-auto min-h-[50vh]">
      {taskStatus.map((status) => (
        <KanbanLane key={status.id} status={status} tasks={task} />
      ))}
    </div>
  </div>
);

export default KanbanColumn;
