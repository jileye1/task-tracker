const { validate: validateUUID } = require("uuid");

const httpTrigger = async function (context, req, projects) {
	try {
		// get user id
		const userId = String(req.query.userId);

		// validate user ID
		if (validateUUID(userId) === 4) {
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
