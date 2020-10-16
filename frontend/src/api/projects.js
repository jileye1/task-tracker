import { msal, apiRequest, devOffline, config } from "./lib";

// projects
export async function fetchProjects() {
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
			.catch((error) => {
				devOffline();
				return null;
			});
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

export async function createProject(newProject) {
	// create new project
}
