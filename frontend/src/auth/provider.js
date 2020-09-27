import * as Msal from "msal";

import config from "../config";

import { msalConf, loginRequest } from "./config";

// create msal object
const msalObj = new Msal.UserAgentApplication(msalConf);

// create idtoken variable
let idToken;

// callback for redirect authentication
function authCallback(error, response) {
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
			// sign-in or sign-up, so handle authentication
			idToken = response.idToken;
			console.log(`RETRIEVED ID TOKEN: ${idToken}`);
		}
	}
}

msalObj.handleRedirectCallback(authCallback);

// login function
function login() {
	msalObj.loginRedirect(loginRequest);
}

// logout function
function logout() {
	msalObj.logout();
}

export { msalObj, loginRequest, login, logout };
