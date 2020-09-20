// const CosmosClient = require("@azure/cosmos").CosmosClient;
// const dbConfig = require("../.config/db");

module.exports = async function (context, req, items) {
	context.log("Request for items.");

	// get project id from request
	const projectId = req.query.projectId || (req.body && req.body.projectId);

	context.log(`Got ${items.length} items.`);

	const responseMessage = JSON.stringify(items);

	context.res = {
		// status: 200, /* Defaults to 200 */
		body: responseMessage,
	};

	context.done();
};
