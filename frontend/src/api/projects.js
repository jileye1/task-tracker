import { setActive } from "../lib/projects";
import { msal, apiRequest, devOffline, config, getToken } from "./lib";

/**
 * Fetches all projects for a certain user.
 *
 * @param {String} id user's UUID for whom to fetch tasks. Will get it from MSAL otherwise.
 * @param {Object} accessToken MSAL access token for API. Prevents duplicate token fetch.
 */
export async function fetchProjects(
	id = null,
	accessToken = null,
	refreshTrigger = null
) {
	// gets actual tasks
	async function _get(token) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.getProjects}?userId=${userId}`,
			{
				method: "GET",
				credentials: "include",
				headers: {
					Authorization: `Bearer ${token.accessToken}`,
				},
			}
		)
			.then((res) => {
				if (res.status === 200) {
					return res.json();
				}
				if (res.status === 500) {
					console.error(
						"API encountered an error: please ask the developers to check their logs."
					);
				}

				return null;
			})
			.then((projects) => {
				// store to localStorage
				localStorage.setItem(`projects`, JSON.stringify(projects));

				// give back data
				return projects;
			})
			.catch((error) => {
				devOffline();
				return null;
			});
	}

	// get user info
	const userId = id ? id : msal().getAccount().accountIdentifier;

	if (accessToken && accessToken.accessToken) return _get(accessToken);

	return getToken(msal(), refreshTrigger, _get);
}

export async function createProject(
	projectToCreate,
	accessToken = null,
	refreshTrigger = null
) {
	return updateProject(projectToCreate, accessToken, refreshTrigger);
}

export async function updateProject(
	projectToUpdate,
	accessToken = null,
	refreshTrigger = null
) {
	async function _update(token) {
		// get data
		return fetch(
			`${config.apiUrl}/${config.endpoints.project}/${projectToUpdate.id}?id=${projectToUpdate.id}`,
			{
				method: "PUT",
				credentials: "include",
				body: JSON.stringify(projectToUpdate),
				headers: {
					Authorization: `Bearer ${token.accessToken}`,
				},
			}
		)
			.then((res) => {
				// log server failures
				if (res.status === 500) {
					console.error(
						"The API encountered an error: please contact an administrator."
					);

					return "error";
				}
				if (res.status === 200) {
					// store project
					storeProject(projectToUpdate);

					return "success";
				}
				if (res.status === 403 || res.status === 401) return "unauthorised";

				// other cases
				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	if (accessToken && accessToken.accessToken) return _update(accessToken);

	return getToken(msal(), refreshTrigger, _update);
}

export async function deleteProject(
	projectToDelete,
	accessToken = null,
	refreshTrigger = null
) {
	async function _delete(token) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.project}/${projectToDelete.id}?projectId=${projectToDelete.id}`,
			{
				method: "DELETE",
				credentials: "include",
				headers: {
					Authorization: `Bearer ${token.accessToken}`,
				},
			}
		)
			.then((res) => {
				// log server failures
				if (res.status === 500) {
					console.error(
						"The API encountered an error: please contact an administrator."
					);

					return "error";
				}
				if (res.status === 200) {
					purgeProject(projectToDelete);

					return "success";
				}
				if (res.status === 403 || res.status === 401) return "unauthorised";

				// other cases
				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	if (accessToken && accessToken.accessToken) return _delete(accessToken);

	return getToken(msal(), refreshTrigger, _delete);
}

export async function leaveProject(
	projectToLeave,
	accessToken = null,
	refreshTrigger = null
) {
	async function _leave(token) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.leaveProject}?projectId=${projectToLeave.id}`,
			{
				method: "POST",
				credentials: "include",
				headers: {
					Authorization: `Bearer ${token.accessToken}`,
				},
			}
		)
			.then((res) => {
				if (res.status === 500)
					console.error(`API encountered an error: ${res.body}`);
				if (res.status === 200) {
					purgeProject(projectToLeave);
					return "success";
				}
				if (res.status === 404) return "notfound";

				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	if (accessToken && accessToken.accessToken) return _leave(accessToken);

	return getToken(msal(), refreshTrigger, _leave);
}

function storeProject(projectToStore) {
	// get projects
	const projects = JSON.parse(localStorage.getItem("projects"));

	if (projects && projects.length > 0) {
		// find and replace
		const index = projects.findIndex(
			(project) => projectToStore.id === project.id
		);

		if (index > -1) {
			projects[index] = projectToStore;
			localStorage.setItem("projects", JSON.stringify(projects));
		} else {
			localStorage.setItem(
				"projects",
				JSON.stringify(projects.concat(projectToStore))
			);
		}
	} else {
		localStorage.setItem("projects", JSON.stringify([projectToStore]));
	}
}

function purgeProject(projectToPurge) {
	// get projects
	const projects = JSON.parse(localStorage.getItem("projects"));

	const prefs = JSON.parse(localStorage.getItem("user.prefs"));

	if (projects && projects.length > 0) {
		// filter
		const newProjects = projects.filter(
			(project) => project.id !== projectToPurge.id
		);

		// store
		localStorage.setItem("projects", JSON.stringify(newProjects));
	}

	// purge prefs
	if (prefs && prefs.project === projectToPurge.id) {
		localStorage.setItem(
			"user.prefs",
			JSON.stringify({ ...prefs, project: undefined })
		);

		setActive();
	}

	// purge tasks
	localStorage.removeItem(`${projectToPurge.id}.tasks`);
}
