import { MsalAuthProvider, LoginType } from "react-aad-msal";
import global from "../config";

import "regenerator-runtime/runtime";

const isDev = process.env.NODE_ENV !== "production";

// Msal Configurations
const config = {
	auth: {
		authority: global.auth.url + "B2C_1_FIT2101_MJJJ",
		clientId: global.auth.clientId,
		validateAuthority: false,
		redirectUri: "http://localhost:8000",
	},
	cache: {
		cacheLocation: "localStorage",
		storeAuthStateInCookie: true,
	},
};

// Authentication Parameters
const authenticationParameters = {
	scopes: global.auth.scopes,
};

// Options
const options = {
	loginType: LoginType.Redirect,
	tokenRefreshUri: window.location.origin + "/auth.html",
};

export const authProvider = new MsalAuthProvider(
	config,
	authenticationParameters,
	options
);
