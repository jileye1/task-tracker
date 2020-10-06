/**
 * API functions
 */

// tasks
import { fetchTasks, addTask, updateTask, removeTask } from "./tasks";

// projects
import { fetchProjects } from "./projects";

export default { fetchTasks, addTask, updateTask, removeTask, fetchProjects };
