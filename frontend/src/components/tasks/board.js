import React, { useEffect, useState } from "react";
import config from "../../config";
import TimeLog from "./timelog";
import TaskList from "./taskList";
import Archive from "./archive";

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

export default ({ editTaskDialogFunc, addTaskDialogFunc }) => {
	const [apiTasks, updateApiTasks] = useState(0);

	const invariant = true;

	useEffect(() => {
		// get data
		fetch(`${config.apiUrl}/tasks/`, {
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
	}, []);

	return (
		<div className={"columns is-mobile " + Style.columns}>
			<TaskList title="Backlog" tasks={tasks} editTaskFunc={editTaskDialogFunc} addTaskFunc={addTaskDialogFunc}></TaskList>
			<TaskList title="To do" tasks={apiTasks} editTaskFunc={editTaskDialogFunc} addTaskFunc={addTaskDialogFunc}></TaskList>
			<TaskList title="In progress" tasks={tasks} editTaskFunc={editTaskDialogFunc} addTaskFunc={addTaskDialogFunc}></TaskList>
			<TaskList title="Done" tasks={tasks} editTaskFunc={editTaskDialogFunc} addTaskFunc={addTaskDialogFunc}></TaskList>
		</div>
	);
};
