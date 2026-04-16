import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import defaultTaskData from '../data/task.json';

export type TaskStep = {
  id?: string;
  step_id: number;
  type: "action" | "decision";
  instruction: string;
  helpMessage?: string;
  icon?: string;
  validation?: {
    correct: { desc: string; action: string; };
    error: { desc: string; action: string; };
  };
};

export type TaskData = {
  taskId: string;
  title: string;
  totalItemsToProcess: number;
  steps: TaskStep[];
};

interface TaskStore {
  tasks: TaskData[];
  saveTask: (task: TaskData) => void;
  deleteTask: (taskId: string) => void;
}

const initTasks = [defaultTaskData].map(t => ({
  ...t,
  steps: t.steps.map((s: any) => ({ ...s, id: s.id || Math.random().toString(36).substr(2, 9) }))
})) as TaskData[];

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: initTasks,
      saveTask: (task) => set((state) => {
        const exists = state.tasks.find(t => t.taskId === task.taskId);
        if (exists) {
          return { tasks: state.tasks.map(t => t.taskId === task.taskId ? task : t) };
        }
        return { tasks: [...state.tasks, task] };
      }),
      deleteTask: (taskId) => set((state) => ({
        tasks: state.tasks.filter(t => t.taskId !== taskId)
      }))
    }),
    {
      name: 'starsail-tasks-storage',
    }
  )
);