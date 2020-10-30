import API from "../../api";

export function getById(id) {
	// get from localStorage
	const projects = JSON.parse(localStorage.getItem("projects"));

	const target = projects.find((project) => project.id === id);

	if (target) return target;
	else {
		// get from API
		return API.fetchProjects();
	}
}
