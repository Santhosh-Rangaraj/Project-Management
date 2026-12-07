import { createContext, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { ActivityItem } from "../types/activity";

type NewActivityInput = Omit<ActivityItem, "id" | "createdAt">;

const defaultSetActivities: Dispatch<SetStateAction<NewActivityInput[]>> = () => {};

export const ActivityContext = createContext({
  activities: [] as ActivityItem[],
  setActivities: defaultSetActivities,
});

export const ActivityProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  return (
    <ActivityContext.Provider value={{ activities, setActivities }}>
      {children}
    </ActivityContext.Provider>
  );
};
