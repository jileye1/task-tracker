import config from "../config";

const msalConf = {
	auth: {
		clientId: config.auth.clientId,
		authority: config.auth.url + config.auth.flow,
		validateAuthority: false,
		redirectUri: config.redirectUri,
		postLogoutRedirectUri: config.auth.redirectUri,
	},
	cache: {
		cacheLocation: "localStorage",
		storeAuthStateInCookie: false,
	},
};

const loginRequest = {
	scopes: config.auth.scopes,
};

export { msalConf, loginRequest };
