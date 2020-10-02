module.exports = async function (context, req, tasks) {
	// get project ID from the query string
	const projectId = req.query.projectId;

	context.res = {
		body: tasks.filter((task) => task.projectId === projectId),
	};
};
