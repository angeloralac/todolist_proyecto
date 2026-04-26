import { create } from "zustand";
import { devtools } from "zustand/middleware";  

export type goal = {
  id: string;
  name: string;
  description: string;
  dueDate: string;
};

type GoalState = {
    goals: goal[];
    setGoals: (goals: goal[]) => void;
    removeGoal: (goal: goal) => void;
    addGoal: (goal: goal) => void;
};

export const useGoalStore = create<GoalState>()(
    devtools(
        (set) => ({
            goals: [],
            setGoals: (goals) => set({ goals }),
           removeGoal: (id: string) =>
  set((state) => ({
    goals: state.goals.filter((g) => g.id !== id)
  }), false, 'removeGoal'),
            addGoal: (goal) => set((state) => ({ goals: [...state.goals, goal] }), false, 'addGoal'),
        }),
        { name: 'goalStore' }
    )
);