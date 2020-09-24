// import { siteMetadata } from "../gatsby-config";

module.exports = {
	apiUrl:
		process.env.NODE_ENV === "production"
			? "https://fit2101-api.azurewebsites.net/api"
			: "http://localhost:7071/api",
	apiKey: process.env.TIMESHEET_API_KEY || "Set an API key",
	title: "Timesheet",
};
