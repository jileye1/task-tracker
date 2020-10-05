const CosmosClient = require("@azure/cosmos").CosmosClient;
const config = require("../config");

module.exports = async function (context, req) {
	context.log("Trigger remove task request.");

	const { endpoint, databaseId } = config;

	const client = new CosmosClient(process.env.CUSTOMCONNSTR_FIT2101RW);

	const database = client.database(databaseId);
	const container = database.container("tasks");

	const id = req.query.id;

	const result = await container.item(id).delete();

	context.res = {
		body: result.resource,
	};
};
