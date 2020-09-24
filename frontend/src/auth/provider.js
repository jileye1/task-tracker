import { MsalAuthProvider, LoginType } from "react-aad-msal";

// Msal Configurations
const config = {
	auth: {
		authority: "https://fit2101mjjj.b2clogin.com/fit2101mjjj.onmicrosoft.com/",
		clientId: "23439821-a19e-463a-933c-1fab0ecd7510",
	},
	cache: {
		cacheLocation: "localStorage",
		storeAuthStateInCookie: true,
	},
};

// Authentication Parameters
const authenticationParameters = {
	scopes: [
		"user.read",
		"https://fit2101mjjj.onmicrosoft.com/Timesheet/demo.read",
	],
};

// Options
const options = {
	loginType: LoginType.Popup,
	tokenRefreshUri: window.location.origin + "/auth.html",
};

export const authProvider = new MsalAuthProvider(
	config,
	authenticationParameters,
	options
);
