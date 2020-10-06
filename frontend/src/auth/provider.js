import config from "../config";
import * as Msal from "msal";

import { msalConf, loginRequest } from "./config";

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
			// go fetch the access token:
			msalObj
				.acquireTokenSilent({
					scopes: config.auth.apiScopes,
				})
				.catch((error) => {
					console.log("Silent token acquisition failed.");

					msalObj.acquireTokenRedirect({
						scopes: config.auth.apiScopes,
					});
				});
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
	obj.handleRedirectCallback(authCallback);
	return obj;
};

export { msal, authCallback, msalConf, loginRequest, apiRequest };
