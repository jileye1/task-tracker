import { msal, apiRequest, devOffline, config } from "./lib";

export async function updateUser(user, accessToken) {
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
	if (accessToken) {
		return _update(user, accessToken);
	} else {
		return msalObj
			.acquireTokenSilent(apiRequest)
			.then((token) => _update(user, token))
			.catch((error) => {
				msalObj.acquireTokenRedirect(apiRequest);
			});
	}
}

export async function getUser(id, accessToken) {
	async function _get(token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}/${id}`, {
			method: "GET",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token}`,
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
	const msalObj = msal();

	// check if token
	if (accessToken) {
		return _get(accessToken);
	} else {
		return msalObj
			.acquireTokenSilent(apiRequest)
			.then((token) => _get(token))
			.catch((error) => {
				msalObj.acquireTokenRedirect(apiRequest);
			});
	}
}

export async function getUserId(email, accessToken) {
	async function _get(token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}?email=${email}`, {
			method: "GET",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token}`,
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
	const msalObj = msal();

	// check if token
	if (accessToken) {
		return _get(accessToken);
	} else {
		return msalObj
			.acquireTokenSilent(apiRequest)
			.then((token) => _get(token))
			.catch((error) => {
				msalObj.acquireTokenRedirect(apiRequest);
			});
	}
}
