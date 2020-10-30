const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, projects) {
	try {
		// get the project
		if (projects.length > 0) {
			// if there is a project, get the first one, as it should be the right one
			// if UUID is unique (it should be)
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
				// go remove the user with filter
				const newMembers = project.members.filter(
					(member) => member.id !== userId
				);

				const newProject = {
					...project,
					members: newMembers,
				};

				context.bindings.projectDocument = JSON.stringify(newProject);
			} else {
				// not in project: they made this request in error
				context.res = {
					status: 401,
					body: `You are not a member of this project.`,
				};

				context.done();
			}
		} else {
			// project not found: can't leave
			context.res = {
				status: 404,
				body: `Project not found.`,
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
