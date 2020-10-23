/**
 * API functions
 */

// tasks
import { fetchTasks, addTask, updateTask, removeTask } from "./tasks";

// projects
import { fetchProjects, createProject, updateProject } from "./projects";

// users
import { updateUser, getUser } from "./users";

export default {
	fetchTasks,
	addTask,
	updateTask,
	removeTask,
	fetchProjects,
	updateUser,
	getUser,
	createProject,
	updateProject,
};
