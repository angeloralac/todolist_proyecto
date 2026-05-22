import { create } from "zustand";
import { devtools } from "zustand/middleware";  
import * as taskApi from "./API/taskApi";

export type task = {
  _id: string;
  name: string;
  description: string;
  duedate: string;
};

type TaskState = {
    tasks: task[];
    setTasks: (tasks: task[]) => void;
    fetchTasks: () => Promise<void>;
    removeTask: (id: string) => Promise<void>;   
    addTask: (task: task) => Promise<void>;
};

export const useTaskStore = create<TaskState>()(
  devtools((set) => ({
    tasks: [],

    setTasks: (tasks: task[]) =>
      set({ tasks }, false, 'Set Tasks'),

    fetchTasks: async () => {
      const data = await taskApi.getTasks();

      set({ tasks: data }, false, 'Fetch Tasks');
    },

    removeTask: async (id: string) => {
      await taskApi.removeTask(id);

      set((state) => ({
        tasks: state.tasks.filter(t => t._id !== id)
      }), false, 'Remove Task');
    },

    addTask: async (task: task) => {
      const newTask = await taskApi.addTask(task);

      set((state) => ({
        tasks: [...state.tasks, newTask]
      }), false, 'Add Task');
    },
  }),
  { name: 'taskStore' })
);