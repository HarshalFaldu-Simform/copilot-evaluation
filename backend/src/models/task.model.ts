const { uuid } = require("uuidv4");

export enum TaskStatus {
  ToDo = "ToDo",
  InProgress = "In Progress",
  Done = "Done"
}

export enum TaskPriority {
  Low = "Low",
  Medium = "Medium",
  High = "High"
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const createTask = (
  title: string,
  description: string,
  status: TaskStatus,
  priority: TaskPriority,
  dueDate: Date
): Task => {
  return {
    id: uuid(),
    title,
    description,
    status,
    priority,
    dueDate,
    createdAt: new Date(),
    updatedAt: new Date()
  };
};
