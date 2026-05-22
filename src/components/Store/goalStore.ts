import { create } from "zustand";
import { devtools } from "zustand/middleware";  
import * as goalApi from "./API/goalApi";

export type goal = {
  _id: string;
  name: string;
  description: string;
  duedate: string;
};

type GoalState = {
    goals: goal[];
    setGoals: (goals: goal[]) => void;
    fetchGoals: () => Promise<void>;
    removeGoal: (id: string) => void;
    addGoal: (goal: goal) => void;
};

export const useGoalStore = create<GoalState>()(
  devtools((set) => ({
    goals: [],
    setGoals: (goals: goal[]) => set({ goals }, false, 'Set Goals'),
    fetchGoals: async () => {
    const data = await goalApi.getGoals();

    console.log("GOALS FROM API:", data);

    set({ goals: data }, false, 'Fetch Goals');
},
    removeGoal: async (_id: string) => {
        await goalApi.removeGoal(_id);
        set((state) => ({ goals: state.goals.filter(g => g._id !== _id) }), false, 'Remove Goal');
    },
    addGoal: async (goal: goal) => {
        const newGoal = await goalApi.addGoal(goal);
        set((state) => ({ goals: [...state.goals, newGoal] }), false, 'Add Goal');
    },
    }),

    { name: 'goalStore' }
    ));

export async function initializeGoals() {
    await useGoalStore.getState().setGoals([]);
}
