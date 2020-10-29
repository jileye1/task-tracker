const { getActive } = require("./active");

export function clearProjectStores(projectId) {
	const projects = JSON.parse(localStorage.getItem("projects"));
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));

	if (projects && projects.length > 0) {
		const index = projects.findIndex((project) => project.id === projectId);

		const cut = projects.slice(0, index).concat(projects.slice(index + 1));

		localStorage.setItem("projects", JSON.stringify(cut));
	}

	if (prefs && prefs.project === projectId) {
		const newPrefs = {
			...prefs,
			project: getActive(),
		};

		localStorage.setItem("user.prefs", JSON.stringify(newPrefs));
	}
}
