import API from "../../api";

import getParse from "../parseStorage";

export function getTask(id, projectId) {
	// get from localStorage
	const tasks = getParse(`${projectId}.tasks`);

	// find in localStorage
	const found = tasks.find((task) => task.id === id);

	if (found) return found;

	// call API
	API.fetchTasks(projectId);

	// return fetch
	return "fetch";
}

export function getTasksFromStorage(projectId) {
	return getParse(`${projectId}.tasks`);
}
