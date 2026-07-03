/**
 * @module batcher
 * Global requestAnimationFrame batching engine (FastDOM pattern).
 *
 * Prevents Layout Thrashing (jank) when multiple components read and write
 * to the DOM on the same scroll event. It groups all DOM reads together,
 * followed by all DOM writes, executing them once per animation frame.
 */

type Task = () => void;

let readTasks: Task[] = [];
let writeTasks: Task[] = [];
let frameId: number | null = null;

const runTasks = (tasks: Task[]) => {
  const currentTasks = tasks.splice(0, tasks.length);
  for (let i = 0; i < currentTasks.length; i++) {
    try {
      currentTasks[i]();
    } catch (e) {
      console.error('[scroll-timeline-react] Error in batched task:', e);
    }
  }
};

const loop = () => {
  frameId = null;

  // Execute all scheduled DOM reads FIRST
  runTasks(readTasks);

  // Execute all scheduled DOM writes SECOND (avoids layout thrashing)
  runTasks(writeTasks);

  // If new tasks were scheduled during the loop, request another frame
  if (readTasks.length > 0 || writeTasks.length > 0) {
    frameId = requestAnimationFrame(loop);
  }
};

const requestFrame = () => {
  if (frameId === null) {
    frameId = requestAnimationFrame(loop);
  }
};

/**
 * Schedules a DOM read operation (e.g., getBoundingClientRect, scrollY).
 * All reads will execute before any writes in the next animation frame.
 * @param task The function to execute.
 */
export const scheduleRead = (task: Task) => {
  readTasks.push(task);
  requestFrame();
};

/**
 * Schedules a DOM write operation (e.g., style.setProperty).
 * All writes will execute after all reads in the next animation frame.
 * @param task The function to execute.
 */
export const scheduleWrite = (task: Task) => {
  writeTasks.push(task);
  requestFrame();
};
