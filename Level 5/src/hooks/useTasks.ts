import { useState } from "react";
import {
  useMutation, // Used when you want to change data on the server. POST/ PATCH/ DELETE
  useQuery, // Used when you want to GET/read data.
  useQueryClient, // This gives you access to TanStack Query's cache manager.
  //"Hey TanStack Query, the tasks might have changed. Please consider the cached tasks outdated and fetch them again."
} from "@tanstack/react-query";

import type {
  CreateTaskRequest,
  TaskFilters,
  UpdateTaskRequest,
} from "../schema/taskSchema";

import { taskService } from "../service/taskService";
import { getErrorMessage } from "../util/getErrorMessage";

export const useTasks = (
  initialPage = 1,
  initialLimit = 10,
  initialFilters?: TaskFilters
) => {
  // =========================
  // Client/UI State
  // =========================
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<TaskFilters | undefined>(
    initialFilters
  );

  const queryClient = useQueryClient();

  // =========================
  // Query: Get Tasks
  // =========================
  // useQuery = "TanStack Query, I want you to manage this data coming from the server."
  const tasksQuery = useQuery({
    queryKey: ["tasks", page, limit, filters],
    queryFn: async () => {
      const result = await taskService.getTasks(
        page,
        limit,
        filters
      );
      if (!result.success) {
        throw new Error(result.error.message);
      }
      return result.data;
    },
  });

  // =========================
  // Mutation: Create Task
  // =========================

  const createTaskMutation = useMutation({
    mutationFn: async (data: CreateTaskRequest) => {
      const result = await taskService.createTask(data);
      if (!result.success) {
        throw new Error(result.error.message);
      }
      return result.data;
    },
    onSuccess: () => {
      // "The tasks data may now be outdated. TanStack Query, check it again."
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  // =========================
  // Mutation: Update Task
  // =========================

  const updateTaskMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateTaskRequest;
    }) => {
      const result = await taskService.updateTask(id, data);
      if (!result.success) {
        throw new Error(result.error.message);
      }
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  // =========================
  // Return
  // =========================

  return {
    // Query data
    tasks: tasksQuery.data?.data ?? [],
    pagination: tasksQuery.data?.pagination ?? null,

    // Filters / pagination state
    page,
    limit,
    filters,

    setPage,
    setLimit,
    setFilters,

    // Query state
    isLoading: tasksQuery.isLoading,
    error: tasksQuery.error?.message ?? null,

    // Refetch
    refetch: tasksQuery.refetch,

    // Mutations
    createTask: createTaskMutation.mutateAsync,

    updateTask: (
      id: string,
      data: UpdateTaskRequest
    ) => updateTaskMutation.mutateAsync({ id, data }),

    // Optional mutation states
    isCreating: createTaskMutation.isPending,
    isUpdating: updateTaskMutation.isPending,
  };
};