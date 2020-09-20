// const CosmosClient = require("@azure/cosmos").CosmosClient;
// const dbConfig = require("../.config/db");

module.exports = async function (context, req, items) {
	context.log("Request for items.");

	// get project id from request
	const projectId = req.query.projectId || (req.body && req.body.projectId);

	context.log(`Got ${items.length} items.`);

	// make it frontend friendly: this is temporary
	tasks = items.map((item) => {
		return {
			id: item.id,
			projectId: item.projectId,
			title: item.TaskTitle,
			description: item.TaskDesc,
		};
	});

	const responseMessage = JSON.stringify(tasks);

	context.res = {
		// status: 200, /* Defaults to 200 */
		body: responseMessage,
	};

	context.done();
};
