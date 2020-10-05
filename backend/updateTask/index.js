module.exports = async function (context, req) {
	try {
		const task = req.body;

		context.bindings.taskDocument = JSON.stringify(task);

		context.res = {
			body: `Added task ${task.id} to project ${task.projectId}`,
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
