import api from ".";
import { msal, apiRequest, devOffline, config } from "./lib";

export async function updateUser(user, accessToken) {
	async function _update(user, token) {
		return fetch(`${config.apiUrl}/${config.endpoints.user}`, {
			method: "PUT",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${token.accessToken}`,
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
