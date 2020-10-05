/**
 * API functions
 */

// get config
import config from "./config";

// set up authentication
import * as Msal from "msal";
import { authCallback, msalConf } from "./auth/provider";

// set api constants
const apiRequest = {
	scopes: config.auth.apiScopes,
};

// create MSAL object
const msal = () => {
	const obj = new Msal.UserAgentApplication(msalConf);
	obj.handleRedirectCallback(authCallback);
	return obj;
};

// handles when the development API is inactive
function devOffline() {
	const message =
		process.env.NODE_ENV === "production"
			? "API request was blocked: it may be temporarily unavailable"
			: "Azure Functions isn't running, so API requests will fail with CORS errors.";

	console.error(message);
	return "blocked";
}

/**
 * Fetches all tasks associated with an input project ID.
 *
 * Will return null if unauthorised, the project doesn't exist, etc.
 *
 * @param {String} projectId UUID for the project to fetch from
 */
async function fetchTasks(projectId) {
	/**
	 * Private function to actually perform a fetch after getting an access token
	 *
	 * @param {Object} accessToken the access token object from MSAL
	 */
	async function _get(accessToken) {
		// get data
		return fetch(
			`${config.apiUrl}/${config.endpoints.getAllTasks}?projectId=${projectId}`,
			{
				method: "GET",
				credentials: "include",
				headers: {
					Authorization: `Bearer ${accessToken.accessToken}`,
				},
			}
		)
			.then((res) => {
				if (res.status === 403 || res.status === 401) {
					// unauthorised: give blank tasks
					return [];
				}
				if (res.status === 500) {
					console.error(
						"API encountered an error: please ask the developers to check their logs."
					);

					// return nothing
					return null;
				}

				return res.json();
			})
			.then((data) => {
				// store to localStorage
				localStorage.setItem(`${projectId}.tasks`, JSON.stringify(data));

				// give back data
				return data;
			})
			.catch((error) => devOffline());
	}

	// acquire token silently: i.e. get the token if we have one already
	// this will fail over to going through a redirect flow if no token is present
	// we can't chain an API action during a redirect as it will be interrupted
	return msal()
		.acquireTokenSilent(apiRequest)
		.then((token) => _get(token))
		.catch((error) => {
			// get via redirect
			return msal().acquireTokenRedirect(apiRequest);
		});
}

/**
 * Creates a new task, fills required forms, and submits it as an update to the
 * API, which will create a new task in the database.
 *
 * @param {Object} taskToAdd produced from editor dialogue; a minimal task
 */
async function addTask(taskToAdd) {
	// get project ID
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));
	const projectId = prefs ? prefs.projectId : config.dummyProjectId;

	// finalise task
	const newTask = {
		...taskToAdd,
		projectId: projectId,
	};

	// call an update
	return updateTask(newTask);
}

/**
 * Updates a task in the database by sending a PUT request to the updateTask
 * function in the API. Tasks must be minimally complete (ID, Project ID).
 *
 * @param {Object} taskToUpdate a task object to update or add
 */
async function updateTask(taskToUpdate) {
	async function _update(token, task) {
		// get data
		return fetch(`${config.apiUrl}/${config.endpoints.tasks}`, {
			method: "PUT",
			credentials: "include",
			body: JSON.stringify(task),
			headers: {
				Authorization: `Bearer ${token.accessToken}`,
			},
		})
			.then((res) => {
				// log server failures
				if (res.status === 500) {
					console.error(
						"The API encountered an error: please contact an administrator."
					);

					return "error";
				}
				if (res.status === 200) {
					// store task
					storeTask(task);

					return "success";
				}
				if (res.status === 403 || res.status === 401) return "unauthorised";

				// other cases
				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	// acquire token silently: i.e. get the token if we have one already
	// this will fail over to going through a redirect flow if no token is present
	// we can't chain an API action during a redirect as it will be interrupted
	return msal()
		.acquireTokenSilent(apiRequest)
		.then((token) => _update(token, taskToUpdate))
		.catch((error) => {
			// get via redirect
			msal().acquireTokenRedirect(apiRequest);
			return null;
		});
}

async function removeTask(taskToRemove) {
	async function _delete(token, task) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.tasks}/?id=${task.id}&projectId=${task.projectId}`,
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
					// store task
					removeTaskFromStore(task);

					return "success";
				}
				if (res.status === 403 || res.status === 401) return "unauthorised";

				// other cases
				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	// acquire token silently: i.e. get the token if we have one already
	// this will fail over to going through a redirect flow if no token is present
	// we can't chain an API action during a redirect as it will be interrupted
	return msal()
		.acquireTokenSilent(apiRequest)
		.then((token) => _delete(token, taskToRemove))
		.catch((error) => {
			// get via redirect
			msal().acquireTokenRedirect(apiRequest);
			return null;
		});
}

function storeTask(taskToStore) {
	// storage key
	const key = `${taskToStore.projectId}.tasks`;

	// find in local storage
	let storedTasks = JSON.parse(localStorage.getItem(key));

	// if it has contents
	if (storedTasks) {
		// remove old task
		const index = storedTasks.findIndex((task) => task.id === taskToStore.id);

		// replace if found
		console.log(`Searching: index=${index}`);

		if (index > -1) {
			storedTasks[index] = taskToStore;
		} else {
			storedTasks.push(taskToStore);
		}

		// store again
		localStorage.setItem(key, JSON.stringify(storedTasks));
	} else {
		// empty task store: create a new one
		localStorage.setItem(key, JSON.stringify(taskToStore));
	}
}

function removeTaskFromStore(taskToRemove) {
	// storage key
	const key = `${taskToRemove.projectId}.tasks`;

	// find in local storage
	let storedTasks = JSON.parse(localStorage.getItem(key));

	// if it has contents
	if (storedTasks) {
		// remove old task
		const without = storedTasks.filter((task) => task.id !== taskToRemove.id);

		// store without that task
		localStorage.setItem(key, JSON.stringify(without));
	}
}

// projects
async function fetchProjects() {
	// gets actual tasks
	async function _get(token, userId) {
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
			.catch((error) => devOffline());
	}

	// get user info
	const userId = msal().getAccount().accountIdentifier;

	return msal()
		.acquireTokenSilent(apiRequest)
		.then((token) => _get(token, userId))
		.catch((error) => {
			msal().acquireTokenRedirect(apiRequest);
			return null;
		});
}

export default { fetchTasks, addTask, updateTask, removeTask, fetchProjects };
