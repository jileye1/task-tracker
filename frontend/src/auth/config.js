import config from "../config";

const msalConf = {
	auth: {
		clientId: config.auth.clientId,
		authority: "config.auth.url" + config.auth.flow,
		validateAuthority: false,
	},
	cache: {
		cacheLocation: "localStorage",
		storeAuthStateInCookie: false,
	},
};

const loginRequest = {
	scopes: config.auth.scopes,
};

export default {
	msalConf,
	loginRequest,
};
