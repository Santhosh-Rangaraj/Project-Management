import { createContext, useState, useContext } from "react";

export interface NotificationItem {
  id: string;
  actor: string;
  message: string;
  category: "task" | "project" | "kanban" | "team";
  createdAt: string;
  isRead: boolean;
  contextInfo?: string; // e.g., "Project: Website Redesign" or "Role: Developer"
}

interface NotificationContextType {
  notifications: NotificationItem[];
  unreadCount: number;
  addNotification: (notification: Omit<NotificationItem, "id" | "createdAt" | "isRead">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}


export const NotificationContext = createContext<NotificationContextType | undefined>(undefined);



export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    // Seed items so you see unread entries instantly
    {
      id: "1",
      actor: "Arun",
      message: 'assigned "Build Login Flow" to Deepak',
      category: "task",
      createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // 10m ago
      isRead: false,
      contextInfo: "Project: Website Redesign",
    },
    {
      id: "2",
      actor: "Deepak",
      message: 'moved "API Setup" to In Progress',
      category: "kanban",
      createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1h ago
      isRead: false,
      contextInfo: "Project: Mobile App",
    },
    {
      id: "3",
      actor: "Arun",
      message: 'created project "Q1 Launch"',
      category: "project",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
      isRead: true,
      contextInfo: "Team: 4 members",
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const addNotification = (input: Omit<NotificationItem, "id" | "createdAt" | "isRead">) => {
    const newNotification: NotificationItem = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      isRead: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
};