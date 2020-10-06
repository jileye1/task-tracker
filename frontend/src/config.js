// import { siteMetadata } from "../gatsby-config";

let redirectUri;

if (process.env.NODE_ENV === "production") {
	// check the target env variable
	if (process.env.TARGET_BRANCH === "release")
		redirectUri = "https://fit2101.azurewebsites.net";
	else redirectUri = "https://fit2101-dev.azurewebsites.net";
} else {
	redirectUri = "http://localhost:8000/";
}

module.exports = {
	apiUrl:
		process.env.NODE_ENV === "production"
			? "https://fit2101-api.azurewebsites.net/api"
			: "http://localhost:7071/api",
	apiKey: process.env.TIMESHEET_API_KEY || "Set an API key",
	title: "Timesheet",
	auth: {
		tenant: "fit2101mjjj.onmicrosoft.com",
		flow: "B2C_1_FIT2101_MJJJ",
		url: "https://fit2101mjjj.b2clogin.com/tfp/fit2101mjjj.onmicrosoft.com/",
		clientId: "23439821-a19e-463a-933c-1fab0ecd7510",
		scopes: ["openid", "profile"],
		apiScopes: ["https://fit2101mjjj.onmicrosoft.com/api/user.api"],
		redirectUri: redirectUri,
	},
	endpoints: {
		getAllTasks: "tasks",
		tasks: "task",
		getProjects: "projects",
		user: "user",
	},
	dummyProjectId: "951bc569-0981-45af-a10c-a5fc61ab72f7",
};
