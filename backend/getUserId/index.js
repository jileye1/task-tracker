module.exports = async function (context, req, users) {
	try {
		// check if users returned anything
		if (users) {
			// return list of users with that email
			context.res = {
				status: 200,
				body: users,
			};
		} else {
			context.res = {
				status: 404,
				body: `User with email ${req.query.email} was not found.`,
			};
		}
	} catch (err) {
		context.res = {
			status: 500,
			body: err.message,
		};
	}
};
