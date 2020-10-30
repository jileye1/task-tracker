import { msal, apiRequest, devOffline, config } from "./lib";

/**
 * Updates user's info in the user database.
 *
 * @param {Object} user a user's information as gathered from MSAL
 * @param {Object} accessToken MSAL access token - can be undefined if not in an MSAL context
 */
export async function updateUser(user, accessToken = null) {
	async function _update(user, token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}/${user.id}`, {
			method: "PUT",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(user),
		})
			.then((res) => {
				if (res.status === 200) {
					localStorage.setItem("user.info", JSON.stringify(user));
					return "success";
				}
			})
			.catch((error) => devOffline());
	}

	// call API
	const msalObj = msal();

	// check if token
	if (accessToken && accessToken.accessToken) return _update(user, accessToken);

	return msalObj
		.acquireTokenSilent(apiRequest)
		.then((token) => _update(user, token.accessToken))
		.catch((error) => {
			msalObj.acquireTokenRedirect(apiRequest);
		});
}

/**
 * Gets user info using their ID. Also stores info to localStorage.
 *
 * @param {*} id UUIDv4 which points to a user
 * @returns undefined if error or no user, user object if a user is found
 */
export async function getUser(id, accessToken = null) {
	async function _get(token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}/${id}`, {
			method: "GET",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token.accessToken}`,
			},
		})
			.then((res) => {
				if (res.status === 200) {
					return res.json();
				}
				return;
			})
			.then((user) => {
				if (user) {
					// save to localStorage
					const storedUsers = JSON.parse(localStorage.getItem("people"));

					if (storedUsers) {
						const index = storedUsers.findIndex(({ id }) => id === user.id);

						if (index > -1) {
							storedUsers[index] = user;
						} else {
							storedUsers.push(user);
						}

						localStorage.setItem("people", JSON.stringify(storedUsers));
					} else {
						// no existing user store
						localStorage.setItem("people", JSON.stringify([user]));
					}

					return user;
				} else return;
			});
	}

	// call API
	if (accessToken && accessToken.accessToken) _get(accessToken);

	const msalObj = msal();

	return msalObj
		.acquireTokenSilent(apiRequest)
		.then((token) => _get(token))
		.catch((error) => {
			msalObj.acquireTokenRedirect(apiRequest);
		});
}

/**
 * Returns a user's info their email address.
 *
 * @param {String} email a **single** email for a registed user
 * @returns undefined if not found, a user object if found
 */
export async function getUserByEmail(email, accessToken = null) {
	async function _get(token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}?email=${email}`, {
			method: "GET",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token.accessToken}`,
			},
		})
			.then((res) => {
				if (res.status === 200) {
					return res.json();
				} else return res.status;
			})
			.then((user) => {
				if (typeof user !== "number") {
					// save to localStorage
					const storedUsers = JSON.parse(localStorage.getItem("people"));

					if (storedUsers) {
						const index = storedUsers.findIndex(({ id }) => id === user.id);

						if (index > -1) {
							storedUsers[index] = user;
						} else {
							storedUsers.push(user);
						}

						localStorage.setItem("people", JSON.stringify(storedUsers));
					} else {
						// no existing user store
						localStorage.setItem("people", JSON.stringify([user]));
					}

					return user;
				}
				if (typeof user === "number") {
					switch (user) {
						case 401:
							return "unauthorised";
						case 403:
							return "unauthorised";
						case 404:
							return "notfound";
						case 500:
							return "error";
						default:
							return "unexpected";
					}
				}

				return;
			});
	}

	// call API
	if (accessToken && accessToken.accessToken) _get(accessToken);

	const msalObj = msal();

	return msalObj
		.acquireTokenSilent(apiRequest)
		.then((token) => _get(token))
		.catch((error) => {
			msalObj.acquireTokenRedirect(apiRequest);
		});
}
