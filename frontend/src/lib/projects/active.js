import config from "../../config";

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

	if (projects && projects.length > 0) {
		if (prefs && prefs.project) {
			// get project
			const fromPrefs = projects.find(
				(project) => project.id === prefs.project
			);
			if (fromPrefs && fromPrefs.id) return fromPrefs;
		}

		// no set active project: select first project in projects store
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
		// don't overwrite existing prefs
		if (prefs.project) {
			const found = projects.find((project) => project.id === prefs.project);
			if (found) return;
		}

		const project = projects[0];
		let newPrefs;

		// set user preference
		if (prefs) {
			newPrefs = { ...prefs, project: project.id };
		} else {
			newPrefs = { project: project.id };
		}

		localStorage.setItem("user.prefs", JSON.stringify(newPrefs));
	} else {
		// remove project from prefs
		const newPrefs = {
			...prefs,
			project: undefined,
		};

		localStorage.setItem("user.prefs", JSON.stringify(newPrefs));
	}
}
