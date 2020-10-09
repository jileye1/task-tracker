module.exports = async function (context, req) {
	try {
		const user = req.body;

		context.bindings.user = JSON.stringify(user);

		context.res = {
			body: `Added task ${user.id} to database.`,
		};

		context.done();
	} catch (err) {
		context.res = {
			status: 500,
			body: err.message,
		};

		context.done();
	}
};
