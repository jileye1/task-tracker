// get config
import config from "../config";

import { msal, apiRequest } from "../auth/provider";

// handles when the development API is inactive
function devOffline() {
	const message =
		process.env.NODE_ENV === "production"
			? "API request was blocked: it may be temporarily unavailable"
			: "Azure Functions isn't running, so API requests will fail with CORS errors.";

	console.error(message);
	return "blocked";
}

// handles token retrieval
export async function getToken(msal, refreshTrigger, callback) {
	return msal
		.acquireTokenSilent(apiRequest)
		.then((token) => callback(token))
		.catch((error) => {
			if (typeof refreshTrigger === "function") refreshTrigger();
			msal.acquireTokenRedirect(apiRequest);
			return null;
		});
}

export { config, msal, apiRequest, devOffline };
