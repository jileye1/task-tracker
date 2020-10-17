import config from "../config";

/**
 * Gets active project.
 *
 * @returns {object} project object
 */
export function getActive() {
	// check user prefs
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));

	// get projects store
	const projects = JSON.parse(localStorage.getItem("projects"));

	if (prefs && prefs.project) {
		// use dummy project if string matches the demo project
		if (prefs.project === config.dummyProjectId)
			return { ...config.dummyProjectData, id: config.dummyProjectId };

		// get project
		return projects.find((project) => project.id === prefs.project);
	}

	// select first project in projects store
	if (projects && projects.length > 0) {
		const project = projects[0];

		// set user preference
		setActive();

		// return project
		return project;
	}

	// otherwise return undefined
	return;
}

/**
 * Sets an active project if possible.
 */
export function setActive() {
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));
	const projects = JSON.parse(localStorage.getItem("projects"));

	// select first project in projects store
	if (projects && projects.length > 0) {
		const project = projects[0];
		let newPrefs;

		// set user preference
		if (prefs) {
			newPrefs = JSON.stringify({ ...prefs, project: project.id });
		} else {
			newPrefs = JSON.stringify({ project: project.id });
		}

		localStorage.setItem("user.prefs", newPrefs);
	}
}
