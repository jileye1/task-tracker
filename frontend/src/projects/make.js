import { v4 as uuidv4 } from "uuid";
import * as psl from "psl";

export function makeProject(projectToCreate, msal) {
	// give project an ID
	const id = uuidv4();

	// get account details
	const user = {
		id: msal.getAccount().idToken.sub,
		email: msal.getAccount().idToken.emails[0],
	};

	// get project domain from user email
	const domain = psl.parse(user.email.split("@")[1]).domain;

	// set initial membership
	const members = [
		{
			id: user.id,
			role: "student",
			admin: true,
		},
	];

	// create project
	const project = {
		...projectToCreate,
		title: projectToCreate.title,
		domain: domain,
		members: members,
	};

	return project;
}
