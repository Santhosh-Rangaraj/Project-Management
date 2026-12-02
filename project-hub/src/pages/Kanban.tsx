import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useContext, useState } from "react";
import KanbanColumn from "@/components/Kanban/KanbanColumn";
import { DndContext } from "@dnd-kit/core";
import { TaskContext } from "@/context/TaskContext";

const Kanban=()=>{
    const { tasks,setTasks } = useContext(TaskContext);
     const [searchTerm, setSearchTerm] = useState("");
        const [filterStatus, setFilterStatus] = useState("all");
        const [filterPriority, setFilterPriority] = useState("all");
        const [filterProject, setFilterProject] = useState("all");

         const  DerivedTaskData=tasks.filter((task:any) => {
        const matchesSearchTerm = task.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilterStatus = filterStatus === "all" || task.status === filterStatus;
        const matchesFilterPriority = filterPriority === "all" || task.priority === filterPriority;
        const matchesFilterProject = filterProject === "all" || task.project === filterProject;
        return matchesSearchTerm && matchesFilterStatus && matchesFilterPriority && matchesFilterProject;
      }
      )

      console.log('DerivedTaskData: ', DerivedTaskData);
    return(
        <div className="p-4">
        <h1>Kanban</h1>
        <p className="text-gray-500">Visualize and manage your workflow</p>

        <div className="flex justify-between items-center m-4 ">
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search tasks..." className="border-2 rounded p-2" />
            <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value)}>
                <SelectTrigger className="w-64 h-12 p-5 rounded-lg border-2">
                    <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Status</SelectLabel>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="todo">To Do</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="review">Review</SelectItem>
                        <SelectItem value="done">Done</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={(value) => setFilterPriority(value)}>
                <SelectTrigger className="w-64 h-12 p-5 rounded-lg border-2">
                    <SelectValue placeholder="Filter by Priority" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Priority</SelectLabel>
                        <SelectItem value="all">All Priorities</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Select value={filterProject} onValueChange={(value) => setFilterProject(value)}>
                <SelectTrigger className="w-64 h-12 p-5 rounded-lg border-2">
                    <SelectValue placeholder="Filter by Project" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Project</SelectLabel>
                        <SelectItem value="all">All Projects</SelectItem>
                        <SelectItem value="project1">Project 1</SelectItem>
                        <SelectItem value="project2">Project 2</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
        <div className="m-grey border-2">
<DndContext onDragEnd={({ active, over }) => {
  if (!over) return;

  setTasks((currentTasks) =>
    currentTasks.map((task) =>
      String(task.id) === String(active.id)
        ? { ...task, status: String(over.id) }
        : task
    )
  );
}}>
            <KanbanColumn task={DerivedTaskData} />
</DndContext>

        </div>
        </div>  
    )
}

export default Kanban;