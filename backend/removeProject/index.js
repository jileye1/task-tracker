const CosmosClient = require("@azure/cosmos").CosmosClient;
const config = require("../config");
const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, projects, tasks) {
	context.log("Trigger remove task request.");

	const { endpoint, databaseId } = config;

	const connectionString = process.env.CUSTOMCONNSTR_FIT2101RW
		? process.env.CUSTOMCONNSTR_FIT2101RW
		: process.env["ConnectionStrings:fit2101rw"];

	const client = new CosmosClient(connectionString);

	const database = client.database(databaseId);
	const projectContainer = database.container("projects");
	const tasksContainer = database.container("tasks");

	const id = req.params.id;

	// get JWT
	const jwt = String(req.headers.authorization).split(" ")[1];

	// decode it
	const token = jwtDecode(jwt);

	// get userId
	const userId = token.sub;

	// find if in project
	const project = projects[0];

	const userInProject = project.members.find(
		(member, index) => member.id == userId
	);

	if (userInProject && userInProject.admin) {
		// authorised: do deletion
		// purge all tasks
		tasks.forEach((task) =>
			tasksContainer.item(task.id, task.projectId).delete()
		);

		// delete the project
		const result = await projectContainer.item(id, project.org).delete();

		context.res = {
			body: result.resource,
		};

		context.done();
	} else {
		context.res = {
			status: 403,
			body: "You do not have access to this project.",
		};
		context.done();
	}
};
