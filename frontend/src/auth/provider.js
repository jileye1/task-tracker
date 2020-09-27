import config from "../config";

import { msalConf, loginRequest } from "./config";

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
			console.log("logged in");
		}
	}
}

export { authCallback, msalConf, loginRequest };
