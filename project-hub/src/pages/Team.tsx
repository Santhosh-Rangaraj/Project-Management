import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import{ Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import CreateTeam from '@/components/Team/CreateTeam';
import TeamList from '@/components/Team/TeamList';
import {useContext} from "react";
import { TeamContext } from "@/context/TeamContext";
import{ActivityContext} from "@/context/ActivityContext";

const Team=()=>{

    const { team,setTeam } = useContext(TeamContext);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterPriority, setFilterPriority] = useState("all");
    const [filterProject, setFilterProject] = useState("all");
    const [editData, setEditData] = useState<any | null>(null);

    const { logActivities } = useContext(ActivityContext);

    const handleEdit = (updatedTask:any) => {
        setEditData(updatedTask);
        setDialogOpen(true);
      }
      const handleDeleteTeam = (taskId:any) => {
        setTeam((prevTasks) => prevTasks.filter((task:any) => task.id !== taskId));
        logActivities({
          category: "team",
          action: "deleted",
          target: taskId,
          actor: "User",
        });
      }

      const handleUpdate = (updatedTask:any) => {
        console.log('updatedTask: ', updatedTask);
        setTeam((prevTasks:any) =>
          prevTasks.map((task:any) =>   
            task.id === updatedTask.id ? updatedTask : task
            )
        );

        setEditData(null);
        setDialogOpen(false);
      }


    return(
        <div className="p-4">
            <div className="flex justify-between items-center">
           <div>
            <h1>Team</h1>
            <p className="mt-1 text-gray-600">Manage your team members and role</p>
            </div>

             <div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger >
                        <button  className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
                            Create Member
                        </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-2xl">
                        <CreateTeam  editTeam={editData} onUpdate={handleUpdate} />
                    </DialogContent>
                </Dialog>
            </div>
            </div>
              <div className="flex justify-between items-center mt-4 ">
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
            <Select value={filterPriority} onValueChange={(value) => setFilterPriority(value)} className="ml-4">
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
            <Select value={filterProject} onValueChange={(value) => setFilterProject(value)} className="ml-4">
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
        <TeamList teamData={team} onEdit={handleEdit} onDelete={handleDeleteTeam} />
        </div>
    )
}

export default Team;