import { useState } from "react";
import {
  PlusCircle,
  CheckCircle2,
  Circle,
  Loader2,
  AlertCircle,
  Pencil,
  X,
  Check,
} from "lucide-react";

import { useTasks } from "../hooks/useTasks";

export default function TaskList() {
  const {
    tasks,
    isLoading,
    error,
    createTask,
    updateTask,
    isCreating,
    isUpdating,
  } = useTasks();

  // =========================
  // Create Task State
  // =========================

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  // =========================
  // Edit Task State
  // =========================

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // =========================
  // Create Task
  // =========================

  const handleCreateTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!newTitle.trim()) {
      setFormError("Title is required");
      return;
    }

    setFormError(null);

    try {
      await createTask({
        title: newTitle,
        description: newDescription,
      });

      setNewTitle("");
      setNewDescription("");
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Failed to create task"
      );
    }
  };

  // =========================
  // Start Editing
  // =========================

  const handleStartEdit = (task: {
    id: string;
    title: string;
    description?: string;
  }) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  // =========================
  // Cancel Editing
  // =========================

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle("");
    setEditDescription("");
  };

  // =========================
  // Save Edit
  // =========================

  const handleSaveEdit = async (id: string) => {
    if (!editTitle.trim()) return;

    try {
      await updateTask(id, {
        title: editTitle,
        description: editDescription,
      });

      handleCancelEdit();
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // Toggle Complete
  // =========================

  const handleToggleTask = async (
    id: string,
    completed: boolean
  ) => {
    try {
      await updateTask(id, {
        completed: !completed,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Header */}

        <header className="border-b border-slate-200 pb-5">
          <h1 className="text-2xl font-bold text-slate-900">
            Task Manager
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Create and manage your tasks.
          </p>
        </header>

        {/* Error */}

        {error && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">
            <AlertCircle className="w-5 h-5" />

            <span className="text-sm">
              {error}
            </span>
          </div>
        )}

        {/* Create Task */}

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">

          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 mb-4">
            <PlusCircle className="w-5 h-5 text-indigo-600" />

            Add New Task
          </h2>

          <form
            onSubmit={handleCreateTask}
            className="space-y-3"
          >

            <input
              type="text"
              placeholder="What needs to be done?"
              value={newTitle}
              onChange={(e) =>
                setNewTitle(e.target.value)
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
            />

            <textarea
              placeholder="Add description..."
              value={newDescription}
              onChange={(e) =>
                setNewDescription(e.target.value)
              }
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none resize-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10"
            />

            {formError && (
              <p className="text-sm text-red-500">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={isCreating}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {isCreating ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </span>
              ) : (
                "Create Task"
              )}
            </button>

          </form>
        </section>
      
        {/* Tasks */}

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">
              Your Tasks
            </h2>

            <span className="text-xs text-slate-500">
              {tasks.length} tasks
            </span>
          </div>
          {/* Loading */}

          {isLoading && (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <Loader2 className="w-7 h-7 animate-spin mx-auto text-indigo-600" />

              <p className="text-sm text-slate-500 mt-3">
                Loading tasks...
              </p>
            </div>
          )}
          {/* Empty */}

          {!isLoading && tasks.length === 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-sm text-slate-500">
                No tasks yet.
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Create your first task above.
              </p>
            </div>
          )}

          {/* Task List */}
          {!isLoading &&
            tasks.map((task) => {

              const isEditing =
                editingTaskId === task.id;

              return (
                <div
                  key={task.id}
                  className={`group bg-white border rounded-2xl p-4 transition ${
                    task.completed
                      ? "border-slate-100 bg-slate-50/50"
                      : "border-slate-200 hover:border-slate-300 shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3">

                    {/* Complete Button */}
                    <button
                      onClick={() =>
                        handleToggleTask(
                          task.id,
                          task.completed
                        )
                      }
                      disabled={isUpdating}
                      className="mt-0.5 shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 hover:text-indigo-500" />
                      )}
                    </button>

                    {/* Task Content */}
                    <div className="flex-1 min-w-0">

                      {isEditing ? (
                        <div className="space-y-2">
                          <input
                            value={editTitle}
                            onChange={(e) =>
                              setEditTitle(e.target.value)
                            }
                            className="w-full px-3 py-2 rounded-lg border border-indigo-300 text-sm outline-none"
                          />

                          <input
                            value={editDescription}
                            onChange={(e) =>
                              setEditDescription(
                                e.target.value
                              )
                            }
                            placeholder="Description..."
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none"
                          />

                        </div>
                      ) : (
                        <>
                          <h3
                            className={`text-sm font-semibold ${
                              task.completed
                                ? "line-through text-slate-400"
                                : "text-slate-800"
                            }`}
                          >
                            {task.title}
                          </h3>

                          {task.description && (
                            <p className="text-xs text-slate-500 mt-1">
                              {task.description}
                            </p>
                          )}
                        </>
                      )}
                    </div>

                    {/* Actions */}

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() =>
                              handleSaveEdit(task.id)
                            }
                            disabled={isUpdating}
                            className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                          >
                            {isUpdating ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Check className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={handleCancelEdit}
                            className="p-2 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() =>
                            handleStartEdit(task)
                          }
                          className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Status */}

                  <div className="mt-3 ml-8">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase ${
                        task.completed
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {task.completed
                        ? "Done"
                        : "Pending"}
                    </span>
                  </div>
                </div>
              );
            })}

        </section>
      </div>
    </div>
  );
}