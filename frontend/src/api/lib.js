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

export { config, msal, apiRequest, devOffline };
