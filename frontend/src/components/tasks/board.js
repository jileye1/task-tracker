import React from "react";

import TaskList from "./taskList";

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
		title: `Task ${i}`,
		description: "Lorem ipsum...",
	},
];

export default () => (
	<div className="columns is-variable is-8">
		<TaskList title="To do" tasks={tasks}></TaskList>
		<TaskList title="In progress" tasks={tasks}></TaskList>
		<TaskList title="Done" tasks={tasks}></TaskList>
	</div>
);
