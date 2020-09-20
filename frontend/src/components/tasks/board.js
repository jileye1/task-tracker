import React, { useEffect, useState } from "react";
import config from "../../config";

import TaskList from "./taskList";

import Style from "../style/board.module.sass";

let i = 23;

const tasks = [
	{
		id: i++,
		title: `Task ${i}`,
		description: "Lorem ipsum...",
	},
	{
		id: i++,
		title: `Task ${i}`,
		description: "Lorem ipsum...",
	},
	{
		id: i++,
		title: `Task ${i + 10}`,
		description: "Lorem ipsum...",
	},
];

export default () => {
	const [apiTasks, updateApiTasks] = useState(0);

	useEffect(() => {
		// get data
		fetch(`${config.apiUrl}/demo`, {
			body: JSON.stringify({
				projectId: 5,
			}),
			method: "POST",
			credentials: "include",
			headers: {
				"x-functions-key": config.apiKey,
			},
		})
			.then((res) => res.json())
			.then((data) => {
				updateApiTasks(data);
			})
			.catch((error) => console.error(error));
	});

	return (
		<div className={"columns is-mobile " + Style.columns}>
			<TaskList title="Backlog" tasks={tasks}></TaskList>
			<TaskList title="To do" tasks={apiTasks}></TaskList>
			<TaskList title="In progress" tasks={tasks}></TaskList>
			<TaskList title="Done" tasks={tasks}></TaskList>
		</div>
	);
};
