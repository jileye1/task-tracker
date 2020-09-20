const CosmosClient = require("@azure/cosmos").CosmosClient;
const dbConfig = require("../.config/db");

module.exports = async function (context, req) {
	context.log("JavaScript HTTP trigger function processed a request.");

	// db setup
	const { endpoint, key, databaseId, containerId } = dbConfig;

	const client = new CosmosClient({ endpoint, key });

	const database = client.database(databaseId);
	// select container == table
	const container = database.container(containerId);

	// get project id from request
	const projectId = req.query.projectId || (req.body && req.body.projectId);
	// const tasks = [
	// 	{
	// 		id: 12,
	// 		projectId: 8,
	// 		title: `Write documentation`,
	// 		description: "Write docs for the new feature we're making.",
	// 	},
	// 	{
	// 		id: 86,
	// 		projectId: 8,
	// 		title: `Add lap button`,
	// 		description: "Add stopwatch lap button to the stopwatch widget.",
	// 	},
	// ];

	// get tasks from db
	// set up query
	const query = `SELECT * FROM c WHERE c.projectId = ${String(projectId)}`;

	const querySpec = {
		query: query,
	};

	// get items
	const { resources: items } = await container.items
		.query(querySpec)
		.fetchAll();

	context.log(`Query occurred: ${items.length} items received.`);

	items.forEach((item) => console.log(item));

	tasks = items.map((item) => {
		return {
			id: item.id,
			projectId: item.projectId,
			title: item.TaskTitle,
			description: item.TaskDesc,
		};
	});

	const responseMessage = projectId
		? JSON.stringify(
				tasks.filter((task) => task.projectId === JSON.parse(projectId))
		  )
		: "null";

	context.res = {
		// status: 200, /* Defaults to 200 */
		body: responseMessage,
	};
};
