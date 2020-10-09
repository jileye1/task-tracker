import config from "../config";
import * as Msal from "msal";

import { msalConf, loginRequest } from "./config";

import API from "../api";

// callback for redirect authentication
const authCallback = (msalObj) => (error, response) => {
	// handle errors
	if (error) {
		console.log(error);
	} else {
		/**
		 * only accept sign-ins or sign-ups
		 * it shouldn't be possible to trigger alternatives such as
		 *  - forgot password
		 *  - edit profile
		 * as these are controlled by Google as the identity provider
		 */
		if (
			response.tokenType === "id_token" &&
			response.idToken.claims["tfp"] === config.auth.flow
		) {
			// mark user data for updating
			localStorage.setItem("user.info.update", "true");

			// go fetch the access token:
			msalObj
				.acquireTokenSilent({
					scopes: config.auth.apiScopes,
				})
				.catch((error) => {
					msalObj.acquireTokenRedirect({
						scopes: config.auth.apiScopes,
					});
				});
		} else if (response.tokenType === "access_token") {
			// get access token
			const token = response.accessToken;

			// check if we need to update
			const mustUpdate = JSON.parse(localStorage.getItem("user.info.update"));

			if (mustUpdate && token) {
				// get user data from MSAL
				const user = {
					id: msalObj.getAccount().accountIdentifier,
					name: msalObj.getAccount().name,
					email: msalObj.getAccount().idToken.emails[0],
				};

				// call API
				API.updateUser(user, token).then((res) => {
					if (res === "success") {
						localStorage.setItem("user.info.update", "false");
					}
				});
			}
		}
	}
};

// set api constants
const apiRequest = {
	scopes: config.auth.apiScopes,
};

// creates an MSAL object
const msal = () => {
	const obj = new Msal.UserAgentApplication(msalConf);
	obj.handleRedirectCallback(authCallback(obj));
	return obj;
};

export { msal, loginRequest, apiRequest };
