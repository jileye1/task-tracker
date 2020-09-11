import React, { useEffect, useState } from "react";
import { useStaticQuery, graphql } from "gatsby";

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
		fetch(`https://fit2101-api.azurewebsites.net/api/demo`, {
			body: JSON.stringify({
				projectId: 8,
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
		<div className="columns is-variable is-8">
			<TaskList title="To do" tasks={apiTasks}></TaskList>
			<TaskList title="In progress" tasks={tasks}></TaskList>
			<TaskList title="Done" tasks={tasks}></TaskList>

			<button class="button is-light">
				<span class="icon is-small">
					<i class="fas fa-plus"></i>
				</span>
				<span>Add Task</span>
			</button>
		</div>
	);
};
