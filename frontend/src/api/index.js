/**
 * API functions
 */

// tasks
import { fetchTasks, addTask, updateTask, removeTask } from "./tasks";

// projects
import {
	fetchProjects,
	createProject,
	updateProject,
	deleteProject,
} from "./projects";

// users
import { updateUser, getUser, getUserByEmail } from "./users";

export default {
	fetchTasks,
	addTask,
	updateTask,
	removeTask,
	fetchProjects,
	updateUser,
	getUser,
	getUserByEmail,
	createProject,
	updateProject,
	deleteProject,
};
