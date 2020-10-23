module.exports = async function (context, req, users) {
	try {
		// check if users returned anything
		if (users && users.length > 0) {
			context.res = {
				status: 200,
				body: users[0],
			};
		} else {
			context.res = {
				status: 404,
				body: `User ID ${req.params.id} was not found.`,
			};
		}
	} catch (err) {
		context.res = {
			status: 500,
			body: err.message,
		};
	}
};
