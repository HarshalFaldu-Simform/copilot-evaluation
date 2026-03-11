import { Task, TaskStatus, TaskPriority } from "../models/task.model";

export const validateTask = (task: Partial<Task>): string[] => {
  const errors: string[] = [];

  if (!task.title || typeof task.title !== "string") {
    errors.push("Title is required and must be a string.");
  }

  if (task.description && typeof task.description !== "string") {
    errors.push("Description must be a string if provided.");
  }

  if (task.status && !Object.values(TaskStatus).includes(task.status)) {
    errors.push(
      `Status must be one of: ${Object.values(TaskStatus).join(", ")}.`
    );
  }

  if (task.priority && !Object.values(TaskPriority).includes(task.priority)) {
    errors.push(
      `Priority must be one of: ${Object.values(TaskPriority).join(", ")}.`
    );
  }

  if (task.dueDate && isNaN(Date.parse(task.dueDate.toString()))) {
    errors.push("Due date must be a valid date.");
  }

  return errors;
};
