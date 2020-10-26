/**
 * Performs syncing of all content for a user.
 */

import { apiRequest } from "../auth/provider";
import getParse from "./parseStorage";
import API from "../api";

export default (msal) => {
	return msal
		.acquireTokenSilent(apiRequest)
		.then((_) => _sync(msal.getAccount()))
		.catch((_) => {
			msal.acquireTokenRedirect(apiRequest);
		});
};

function _sync(account) {
	// get this user's info if it exists
	const userInfo = getParse("user.info");

	if (!userInfo) {
		// get from API
		API.getUser(account.accountIdentifer).then((user) => _projects(user));
	} else {
		_projects(userInfo);
	}
}

function _projects(userInfo) {
	// get projects
	const projects = getParse("projects");

	if (!projects) {
		API.fetchProjects(userInfo.id).then((projects) => _projectSync(projects));
	} else {
		_projectSync(projects);
	}
}

function _projectSync(projects) {
	// check how many projects
	if (projects.length > 0) {
		projects.forEach((project) => {
			// fetch tasks for each
			API.fetchTasks(project.id);

			// fetch people for each
			projects.members.forEach((member) => API.getUser(member.id));
		});
	}
}
