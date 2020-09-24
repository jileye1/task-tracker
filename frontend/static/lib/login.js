/**
 * Azure AD B2C Login
 */

const b2cEndpoint =
	"https://fit2101mjjj.b2clogin.com/fit2101mjjj.onmicrosoft.com/";

// policies and endpoints
const b2cPolicies = {
	names: {
		signUpSignIn: "b2c_1_susi",
		forgotPassword: "b2c_1_reset",
		editProfile: "b2c_1_edit_profile",
	},
	authorities: {
		signUpSignIn: {
			authority: b2cEndpoint + signUpSignIn,
		},
		forgotPassword: {
			authority: b2cEndpoint + forgotPassword,
		},
		editProfile: {
			authority: b2cEndpoint + editProfile,
		},
	},
};

/**
 * Config object for MSAL
 * */
const msalConfig = {
	auth: {
		clientId: "23439821-a19e-463a-933c-1fab0ecd7510",
		authority: b2cPolicies.authorities.signUpSignIn.authority,
		validateAuthority: false,
	},
	cache: {
		cacheLocation: "localStorage",
		storeAuthStateInCookie: false,
	},
};

/**
 * OpenID/OAuth scopes to grant on login
 */
const loginRequest = {
	scopes: ["openid", "profile"],
};

// Create the main myMSALObj instance
const appMSAL = new Msal.UserAgentApplication(msalConfig);

let accessToken;

// Register Callbacks for Redirect flow
appMSAL.handleRedirectCallback(authRedirectCallBack);

function authRedirectCallBack(error, response) {
	// Error handling
	if (error) {
		console.log(error);

		// Check for forgot password error
		// Learn more about AAD error codes at https://docs.microsoft.com/en-us/azure/active-directory/develop/reference-aadsts-error-codes
		if (error.errorMessage.indexOf("AADB2C90118") > -1) {
			try {
				// Password reset policy/authority
				appMSAL.loginRedirect(b2cPolicies.authorities.forgotPassword);
			} catch (err) {
				console.log(err);
			}
		}
	} else {
		// We need to reject id tokens that were not issued with the default sign-in policy.
		// "acr" claim in the token tells us what policy is used (NOTE: for new policies (v2.0), use "tfp" instead of "acr")
		// To learn more about b2c tokens, visit https://docs.microsoft.com/en-us/azure/active-directory-b2c/tokens-overview
		if (
			response.tokenType === "id_token" &&
			response.idToken.claims["acr"] === b2cPolicies.names.forgotPassword
		) {
			appMSAL.logout();
			window.alert(
				"Password has been reset successfully. \nPlease sign-in with your new password."
			);
		} else if (
			response.tokenType === "id_token" &&
			response.idToken.claims["acr"] === b2cPolicies.names.editProfile
		) {
			window.alert("Profile has been updated successfully.");
		} else if (
			response.tokenType === "id_token" &&
			response.idToken.claims["acr"] === b2cPolicies.names.signUpSignIn
		) {
			console.log("id_token acquired at: " + new Date().toString());
		} else if (response.tokenType === "access_token") {
			console.log("access_token acquired at: " + new Date().toString());
			accessToken = response.accessToken;
		} else {
			console.log("Token type is: " + response.tokenType);
		}
	}
}

function signIn() {
	appMSAL.loginRedirect(loginRequest);
}

function logout() {
	// just clears this session
	appMSAL.logout();
}

function editProfile() {
	appMSAL.loginRedirect(b2cPolicies.authorities.editProfile);
}
