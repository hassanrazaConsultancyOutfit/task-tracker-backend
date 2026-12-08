import { ValidationError } from './validation.js';

export function addTask(tasks, title) {
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const task = { id, title, done: false, createdAt: new Date().toISOString() };
  return { tasks: [...tasks, task], task };
}

export function completeTask(tasks, id) {
  const target = tasks.find((t) => t.id === id);
  if (!target) throw new ValidationError(`Task ${id} not found.`);
  if (target.done) throw new ValidationError(`Task ${id} is already completed.`);
  const updated = tasks.map((t) => (t.id === id ? { ...t, done: true } : t));
  return { tasks: updated, task: { ...target, done: true } };
}


