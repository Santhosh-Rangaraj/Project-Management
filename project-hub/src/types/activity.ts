export type ActivityCategory = "project" | "task" | "team" | "user" | "comment" | "file"|"kanban";


export interface ActivityItem {
  id: string;
  category: ActivityCategory;
  action: string;
  createdAt: string;
  target:string;
  actor:string;
}
