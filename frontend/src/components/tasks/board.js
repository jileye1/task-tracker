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

export default ({editTaskDialogFunc}) => {
	const [apiTasks, updateApiTasks] = useState(0);

	const invariant = true;

	useEffect(() => {
		// get data
		fetch(`${config.apiUrl}/getTasks/`, {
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
	}, [invariant]);

	return (
		<div className={"columns is-mobile " + Style.columns}>
			<TaskList title="Backlog" tasks={tasks} editTaskFunc={editTaskDialogFunc}></TaskList>
			<TaskList title="To do" tasks={apiTasks} editTaskFunc={editTaskDialogFunc}></TaskList>
			<TaskList title="In progress" tasks={tasks} editTaskFunc={editTaskDialogFunc}></TaskList>
			<TaskList title="Done" tasks={tasks} editTaskFunc={editTaskDialogFunc}></TaskList>
		</div>
	);
};
