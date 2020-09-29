import { CosmosClient } from "@azure/cosmos";
const config = require("../config");
const { validate: validateUUID } = require("uuid");

const httpTrigger = async function (context, req) {
	try {
		const { endpoint, key, databaseId, containerId } = config;

		const client = new CosmosClient({ endpoint, key });

		const database = client.database(databaseId);
		const container = database.container("projects");

		// get user id
		const userId = String(req.body || req.query.userId);

		// validate user ID
		if (validateUUID(userId) === 4) {
			// if we have a valid UUID for the user, continue
			let query = {
				query: `SELECT * FROM c WHERE EXISTS(SELECT VALUE m FROM m IN c.members WHERE m.id = '${userId}')`,
			};

			let { projects } = await container.items.query(query).fetchAll();

			context.res = {
				body: projects,
			};
		} else {
			context.res = {
				status: 400,
				body: "Invalid userId: should be RFC UUIDv4",
			};
		}
	} catch (err) {
		context.res = {
			status: 404,
			body: err.message,
		};
	}
};

export default httpTrigger;
