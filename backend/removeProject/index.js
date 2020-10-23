const CosmosClient = require("@azure/cosmos").CosmosClient;
const config = require("../config");
const jwtDecode = require("jwt-decode");

module.exports = async function (context, req, projects) {
	context.log("Trigger remove task request.");

	const { endpoint, databaseId } = config;

	const connectionString = process.env.CUSTOMCONNSTR_FIT2101RW
		? process.env.CUSTOMCONNSTR_FIT2101RW
		: process.env["ConnectionStrings:fit2101rw"];

	const client = new CosmosClient(connectionString);

	const database = client.database(databaseId);
	const container = database.container("projects");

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

	if (userInProject || project.id === "951bc569-0981-45af-a10c-a5fc61ab72f7") {
		// authorised: do deletion
		const result = await container.item(id, project.org).delete();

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
