import { Request, Response } from "express";
import { Task, TaskStatus, TaskPriority } from "../models/task.model";
import { validateTask } from "../utils/validation";

let tasks: Task[] = [];

export const createTask = (req: Request, res: Response): Response => {
  const { title, description, status, priority, dueDate } = req.body;

  const validationErrors = validateTask({
    title,
    description,
    status,
    priority,
    dueDate
  });
  if (validationErrors.length > 0) {
    return res.status(400).json({ errors: validationErrors });
  }

  const newTask: Task = {
    id: `${tasks.length + 1}`,
    title,
    description,
    status: status || TaskStatus.ToDo,
    priority: priority || TaskPriority.Medium,
    dueDate: new Date(dueDate),
    createdAt: new Date(),
    updatedAt: new Date()
  };

  tasks.push(newTask);
  return res
    .status(201)
    .json({ message: "Task created successfully", task: newTask });
};

export const getTasks = (req: Request, res: Response): Response => {
  return res.status(200).json({ tasks });
};

export const getTaskById = (req: Request, res: Response): Response => {
  const { id } = req.params;
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(200).json({ task });
};

export const updateTask = (req: Request, res: Response): Response => {
  const { id } = req.params;
  const { title, description, status, priority, dueDate } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const validationErrors = validateTask({
    title,
    description,
    status,
    priority,
    dueDate
  });
  if (validationErrors.length > 0) {
    return res.status(400).json({ errors: validationErrors });
  }

  const updatedTask: Task = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    description: description || tasks[taskIndex].description,
    status: status || tasks[taskIndex].status,
    priority: priority || tasks[taskIndex].priority,
    dueDate: dueDate ? new Date(dueDate) : tasks[taskIndex].dueDate,
    updatedAt: new Date()
  };

  tasks[taskIndex] = updatedTask;
  return res
    .status(200)
    .json({ message: "Task updated successfully", task: updatedTask });
};

export const deleteTask = (req: Request, res: Response): Response => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(taskIndex, 1);
  return res.status(200).json({ message: "Task deleted successfully" });
};
