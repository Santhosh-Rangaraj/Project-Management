import { createContext, useState } from "react";

/** @type {import("react").Dispatch<import("react").SetStateAction<any[]>>} */
const defaultSetTasks = () => {};

export const TaskContext = createContext({
  tasks: [],
  setTasks: defaultSetTasks,
});

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  return (
    <TaskContext.Provider value={{ tasks, setTasks }}>
      {children}
    </TaskContext.Provider>
  );
};
