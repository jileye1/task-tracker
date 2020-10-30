const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, projects) {
	try {
		const newProject = req.body;

		// get old project if it exists
		if (projects.length > 0) {
			// if there is a project, get the first one
			const project = projects[0];

			// get user info
			const jwt = String(req.headers.authorization).split(" ")[1];
			const token = jwtDecode(jwt);
			const userId = token.sub;

			// check if user is a member
			const userInProject = project.members.find(
				(member, index) => member.id === userId
			);

			if (userInProject) {
				// check if admin
				if (userInProject.admin) {
					// access granted
					context.bindings.projectDocument = JSON.stringify(newProject);

					context.res = {
						status: 200,
					};

					context.done();
				} else {
					// not in project: deny
					context.res = {
						status: 403,
						body: `You are not an admin of this project.`,
					};

					context.done();
				}
			} else {
				// not in project: deny
				context.res = {
					status: 403,
					body: `You are not a member of this project.`,
				};

				context.done();
			}
		} else {
			// new project: go ahead
			context.bindings.projectDocument = JSON.stringify(newProject);

			context.res = {
				status: 200,
			};

			context.done();
		}
	} catch (err) {
		context.res = {
			status: 500,
			body: err.message,
		};

		context.done();
	}
};
