const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, tasks, projects) {
	// get JWT and decode it: Azure validates signatures before this function
	// can run, so we can just take the payload and decode it
	const jwt = String(req.headers.authorization).split(" ")[1];

	// decode it
	const token = jwtDecode(jwt);

	// get userId
	const userId = token.sub;

	// assume UUIDs are unique, so only one item in projects
	const project = projects[0];

	// check if user is in project
	const userInProject = project.members.find(
		(member, index) => member.id == userId
	);

	// that UUID is a dummy project for demo purposes.
	if (userInProject || project.id === "951bc569-0981-45af-a10c-a5fc61ab72f7") {
		context.res = {
			body: tasks.filter((task) => task.projectId === project.id),
		};
	} else {
		context.res = {
			status: 403,
			body: "You do not have access to this project.",
		};
	}
};
