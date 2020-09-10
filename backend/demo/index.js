module.exports = async function (context, req) {
	context.log("JavaScript HTTP trigger function processed a request.");

	const projectId = req.query.projectId || (req.body && req.body.projectId);
	const tasks = [
		{
			id: 12,
			projectId: 8,
			title: `Write documentation`,
			description: "Write docs for the new feature we're making.",
		},
		{
			id: 86,
			projectId: 8,
			title: `Add lap button`,
			description: "Add stopwatch lap button to the stopwatch widget.",
		},
	];

	const responseMessage = projectId
		? JSON.stringify(
				tasks.filter((task) => task.projectId === JSON.parse(projectId))
		  )
		: "null";

	context.res = {
		// status: 200, /* Defaults to 200 */
		body: responseMessage,
	};
};
