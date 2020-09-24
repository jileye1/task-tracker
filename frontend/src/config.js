// import { siteMetadata } from "../gatsby-config";

module.exports = {
	apiUrl:
		process.env.NODE_ENV === "production"
			? "https://fit2101-api.azurewebsites.net/api"
			: "http://localhost:7071/api",
	apiKey: process.env.TIMESHEET_API_KEY || "Set an API key",
	title: "Timesheet",
	auth: {
		url: "https://fit2101mjjj.b2clogin.com/fit2101mjjj.onmicrosoft.com/",
		clientId: "23439821-a19e-463a-933c-1fab0ecd7510",
		scopes: ["https://fit2101mjjj.onmicrosoft.com/Timesheet/demo.read"],
	},
	authRedirectUri:
		process.env.NODE_ENV === "production"
			? "https://fit2101-dev.azurewebsites.net"
			: "http://localhost:8000/",
};
