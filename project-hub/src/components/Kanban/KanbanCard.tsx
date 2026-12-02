import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useDraggable } from "@dnd-kit/core";
import { is } from "date-fns/locale";



const KanbanCard = ({ task }: { task: any }) => {
  const { attributes, listeners, setNodeRef, transform,isDragging } = useDraggable({
    id: task.id,
  });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;
   { }
  return (
      <Card
        className={`w-full border-1 cursor-grab ${isDragging ? "z-50 shadow-lg opacity-80" : ""}`}
        ref={setNodeRef}
        {...attributes}
        {...listeners}
        style={style}
      >
        <CardHeader>
          <Badge variant="secondary" className="px-4 py-4 mb-2 text-lg font-semibold">
            {task.priority}
          </Badge>
          <CardTitle>{task.title}</CardTitle>
          <CardDescription>Project: {task.project}</CardDescription>
          {/* <CardAction>Card Action</CardAction> */}
        </CardHeader>
        <CardContent>
          <p>Due Date: {task.dueDate}</p>
        </CardContent>
        <CardFooter className='p-1'>
          <div className="ml-3 flex justify-between items-center w-full">
            <p >Date</p>
            <Avatar>
              <AvatarImage />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
        </CardFooter>
      </Card>
  );
};

export default KanbanCard;
