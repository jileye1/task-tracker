import React, { useEffect, useState } from "react";
import { useStaticQuery, graphql } from "gatsby";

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

	const apiQuery = useStaticQuery(
		graphql`
			query {
				site {
					siteMetadata {
						apiKey
					}
				}
			}
		`
	);

	useEffect(() => {
		// get data
		fetch(`http://localhost:7071/api/demo`, {
			body: JSON.stringify({
				projectId: 5,
			}),
			method: "POST",
			credentials: "include",
			headers: {
				"x-functions-key": apiQuery.site.siteMetadata.apiKey,
			},
		})
			.then((res) => res.json())
			.then((data) => {
				updateApiTasks(data);
			})
			.catch((error) => console.error(error));
	}, [apiQuery]);

	return (
		<div className={"columns " + Style.columns}>
			<TaskList title="Backlog" tasks={tasks}></TaskList>
			<TaskList title="To do" tasks={apiTasks}></TaskList>
			<TaskList title="In progress" tasks={tasks}></TaskList>
			<TaskList title="Done" tasks={tasks}></TaskList>

			<button className="button is-light">
				<span className="icon is-small">
					<i className="fas fa-plus"></i>
				</span>
				<span>Add Task</span>
			</button>
		</div>
	);
};
