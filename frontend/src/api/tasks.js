import { msal, apiRequest, devOffline, config } from "./lib";
import { getActive, clearProjectStores } from "../lib/projects";

/**
 * Fetches all tasks associated with an input project ID.
 *
 * Will return null if unauthorised, the project doesn't exist, etc.
 *
 * @param {String} projectId UUID for the project to fetch from
 * @param {Object} accessToken MSAL API access - optional
 */
async function fetchTasks(projectId, accessToken = null) {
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
				if (res.status === 404) {
					// deleted project - clear storage
					clearProjectStores(projectId);

					// pass notifier
					return "deleted";
				}

				return res.json();
			})
			.then((data) => {
				if (data === null) return null;
				if (data === "deleted") return "deleted";

				// store to localStorage
				localStorage.setItem(`${projectId}.tasks`, JSON.stringify(data));

				// give back data
				return data;
			})
			.catch((error) => devOffline());
	}

	// shortcut if we have accessToken
	if (accessToken && accessToken.accessToken) return _get(accessToken);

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
async function addTask(taskToAdd, accessToken = null) {
	// get project ID
	const projectId = getActive().id;

	// finalise task
	const newTask = {
		...taskToAdd,
		projectId: projectId,
	};

	// call an update
	return updateTask(newTask, accessToken);
}

/**
 * Updates a task in the database by sending a PUT request to the updateTask
 * function in the API. Tasks must be minimally complete (ID, Project ID).
 *
 * @param {Object} taskToUpdate a task object to update or add
 */
async function updateTask(taskToUpdate, accessToken = null) {
	async function _update(token, task) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.task}/${task.id}?projectId=${taskToUpdate.projectId}`,
			{
				method: "PUT",
				credentials: "include",
				body: JSON.stringify(task),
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
					storeTask(task);

					return "success";
				}
				if (res.status === 403 || res.status === 401) return "unauthorised";

				// other cases
				return "unexpected";
			})
			.catch((_) => devOffline());
	}

	if (accessToken && accessToken.accessToken)
		return _update(accessToken, taskToUpdate);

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

async function removeTask(taskToRemove, accessToken = null) {
	async function _delete(token, task) {
		return fetch(
			`${config.apiUrl}/${config.endpoints.task}/${task.id}?projectId=${task.projectId}`,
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

	if (accessToken && accessToken.accessToken)
		_delete(accessToken, taskToRemove);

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

export { fetchTasks, addTask, removeTask, updateTask };
