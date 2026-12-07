import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { ProjectProvider } from "./context/ProjectContext.tsx";
import { TaskProvider } from "./context/TaskContext";
import {TeamProvider} from "./context/TeamContext";

createRoot(document.getElementById("root")!).render(
  
  <ProjectProvider>
    <TaskProvider>
      <TeamProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </TeamProvider>
    </TaskProvider>
  </ProjectProvider>,
);
