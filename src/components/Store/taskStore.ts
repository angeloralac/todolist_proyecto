import { create } from "zustand";
import { devtools } from "zustand/middleware";  

export type Task = {
  id: string;
  name: string;
  description: string;
  dueDate: string;
};

type TaskState = {
    tasks: Task[];
    setTasks: (tasks: Task[]) => void;
    removeTask: (task: Task) => void;
    addTask: (task: Task) => void;
};

export const useTaskStore = create<TaskState>()(
    devtools(
        (set) => ({
            tasks: [],
            setTasks: (tasks) => set({ tasks }),
           removeTask: (id: string) =>
  set((state) => ({
    tasks: state.tasks.filter((t) => t.id !== id)
  }), false, 'removeTask'),
            addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] }), false, 'addTask'),
        }),
        { name: 'TaskStore' }
    )
);