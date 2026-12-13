import { createContext, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { ActivityItem } from "../types/activity";

type NewActivityInput = Omit<ActivityItem, "id" | "createdAt">;

const defaultLogActivities = (_newActivity: NewActivityInput) => {};

export const ActivityContext = createContext({
  activities: [] as ActivityItem[],
  logActivities: defaultLogActivities,
});

export const ActivityProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const logActivities = (newActivity: NewActivityInput) => {
    const activityWithId: ActivityItem = {
      ...newActivity,
      id: crypto.randomUUID(),
      createdAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' }),
    };
    setActivities((prevActivities) => [...prevActivities, activityWithId]);
  };
  return (
    <ActivityContext.Provider value={{ activities, logActivities }}>
      {children}
    </ActivityContext.Provider>
  );
};
