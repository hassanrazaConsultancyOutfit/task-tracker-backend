import fs from 'node:fs/promises';
import path from 'node:path';

function getFilePath() {
  return path.resolve(process.env.TASKS_FILE ?? 'tasks.json');
}

export async function loadTasks() {
  try {
    const raw = await fs.readFile(getFilePath(), 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return []; // file doesn't exist yet: start empty
    if (err instanceof SyntaxError) {
      throw new Error('tasks file is corrupted (invalid JSON).');
    }
    throw err;
  }
}

export async function saveTasks(tasks) {
  await fs.writeFile(getFilePath(), JSON.stringify(tasks, null, 2), 'utf8');
}