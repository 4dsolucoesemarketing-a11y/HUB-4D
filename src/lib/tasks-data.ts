import "server-only";
import { Task } from "./types";
import fs from "fs/promises";
import path from "path";

const tasksFilePath = path.join(process.cwd(), "src", "lib", "tasks.json");

async function readTasks(): Promise<Task[]> {
  try {
    const data = await fs.readFile(tasksFilePath, "utf-8");
    const tasks = JSON.parse(data) as Task[];
    return tasks.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() || (a.time || "").localeCompare(b.time || ""));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    console.error("Error reading tasks file:", error);
    throw error;
  }
}

async function writeTasks(tasks: Task[]): Promise<void> {
  try {
    await fs.writeFile(tasksFilePath, JSON.stringify(tasks, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing tasks file:", error);
    throw error;
  }
}

export async function getTasks(): Promise<Task[]> {
  return readTasks();
}

type NewTask = Omit<Task, "id" | "createdAt">;

export async function addTask(newTask: NewTask): Promise<Task> {
  const tasks = await readTasks();
  const task: Task = {
    ...newTask,
    id: (Math.random() * 10000).toFixed(0).toString(),
    createdAt: new Date().toISOString(),
  };
  const newTasks = [...tasks, task];
  await writeTasks(newTasks);
  return task;
}

export async function deleteTask(id: string): Promise<void> {
  let tasks = await readTasks();
  const initialLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== id);
  if (tasks.length < initialLength) {
    await writeTasks(tasks);
  } else {
    throw new Error("Task not found");
  }
}
