import { addTask, completeTask } from './tasks.js';
import { loadTasks, saveTasks } from './storage.js';
import { validateTitle, parseId, ValidationError } from './validation.js';

const USAGE = `Usage:
  npm start -- add "<title>"
  npm start -- list
  npm start -- complete <id>`;

async function main() {
  const [command, ...args] = process.argv.slice(2);
  const tasks = await loadTasks();

  switch (command) {
    case 'add': {
      const title = validateTitle(args.join(' '));
      const result = addTask(tasks, title);
      await saveTasks(result.tasks);
      console.log(`Added #${result.task.id}: ${result.task.title}`);
      break;
    }
    case 'list': {
      if (tasks.length === 0) return console.log('No tasks yet.');
      for (const t of tasks) {
        console.log(`${t.done ? '[x]' : '[ ]'} #${t.id} ${t.title}`);
      }
      break;
    }
    case 'complete': {
      const id = parseId(args[0]);
      const result = completeTask(tasks, id);
      await saveTasks(result.tasks);
      console.log(`Completed #${result.task.id}: ${result.task.title}`);
      break;
    }
    default:
      console.log(USAGE);
      process.exitCode = command ? 1 : 0;
  }
}

main().catch((err) => {
  if (err instanceof ValidationError) {
    console.error(`Error: ${err.message}`);
  } else {
    console.error('Unexpected error:', err);
  }
  process.exitCode = 1;
});