const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, projects) {
	try {
		if (projects) {
			const project = projects[0];
			const task = req.body;

			// get user info
			const jwt = String(req.headers.authorization).split(" ")[1];
			const token = jwtDecode(jwt);
			const userId = token.sub;

			// check if user is a member
			const userInProject = project.members.find(
				(member, index) => member.id === userId
			);

			if (
				userInProject ||
				project.id === "951bc569-0981-45af-a10c-a5fc61ab72f7"
			) {
				// access granted
				context.bindings.taskDocument = JSON.stringify(task);

				context.res = {
					body: `Added task ${task.id} to project ${task.projectId}`,
				};

				context.done();
			} else {
				context.res = {
					status: 403,
					body: "You do not have access to this project.",
				};
			}
		} else {
			context.res = {
				status: 400,
				body: "Project ID is either not in the query or erroneous.",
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
