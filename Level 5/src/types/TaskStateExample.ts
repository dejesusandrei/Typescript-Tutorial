import type { Task } from '../types/Task'

export type TaskState = {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
};

export type TaskAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Task[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "REMOVE_TASK"; payload: string };