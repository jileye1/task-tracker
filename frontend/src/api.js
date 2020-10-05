/**
 * API functions
 */

// get config
import config from "./config";

// set up authentication
import * as Msal from "msal";
import { authCallback, msalConf, loginRequest } from "./auth/provider";

// UUID support
import { v4 as uuidv4 } from "uuid";

// set api constants
const url = config.apiUrl;
const auth = config.auth;

// create MSAL object
const msal = () => {
	const obj = new Msal.UserAgentApplication(msalConf);
	obj.handleRedirectCallback(authCallback);
	return obj;
};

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
				// check status
				console.log("API HTTP STATUS: " + String(res.status));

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
				localStorage.setItem("tasks", JSON.stringify(data));

				// give back data
				return data;
			})
			.catch((error) => {
				console.error(
					"API request was blocked: it may be temporarily unavailable. If viewing from localhost, please start an API development instance and refresh."
				);
				return "blocked";
			});
	}

	// get scopes for accessing API
	const apiRequest = {
		scopes: config.auth.apiScopes,
	};

	// acquire token silently: i.e. get the token if we have one already
	// this will fail over to going through a redirect flow if no token is present
	return msal()
		.acquireTokenSilent(apiRequest)
		.then((token) => _get(token))
		.catch((error) => {
			// get via redirect
			return msal().acquireTokenRedirect(apiRequest);
		});
}

/**
 * Creates a new task and submits it to the API server. Generates the ID.
 *
 * @param {Object} taskToAdd produced from editor dialogue; a full task
 * @param {Function} notifier a function that, when called, triggers a GUI
 * notification that informs the user of success or failure.
 */
function addTask(taskToAdd, notifier) {
	async function _add(token, task) {
		// get data
		return fetch(`${config.apiUrl}/${config.endpoints.addTask}`, {
			method: "POST",
			credentials: "include",
			body: JSON.stringify(task),
			headers: {
				Authorization: `Bearer ${token.accessToken}`,
			},
		});
	}

	// get project ID
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));
	const projectId = prefs ? prefs.projectId : config.dummyProjectId;

	// finalise task
	const newTask = {
		...taskToAdd,
		projectId: projectId,
	};
}

export { fetchTasks };
