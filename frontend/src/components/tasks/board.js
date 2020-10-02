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

class Board extends React.Component {
	state = {
		tasks: [],
		authToken: "",
	};

	componentDidMount() {
		// get localstorage tasks
		const storedTasks = localStorage.getItem("tasks");

		if (storedTasks) {
			this.setState({
				tasks: JSON.parse(storedTasks),
			});
		}

		// start task fetch
		this.fetchTasks();
	}

	/**
	 * Fetches tasks from the API
	 */
	async fetchTasks() {
		// get auth details
		const authToken = await this.props.msal
			.acquireTokenSilent({
				scopes: config.auth.apiScopes,
			})
			.catch((error) => {
				console.log("Silent token acquisition failed.");
				return this.props.msal.acquireTokenRedirect({
					scopes: config.auth.apiScopes,
				});
			});

		const projectId = "951bc569-0981-45af-a10c-a5fc61ab72f7";

		// get data
		fetch(`${config.apiUrl}/test-fetch-tasks?projectId=${projectId}`, {
			method: "GET",
			credentials: "include",
			headers: {
				Authorization: `Bearer ${authToken.accessToken}`,
			},
		})
			.then((res) => res.json())
			.then((data) => {
				// store to localStorage
				localStorage.setItem("tasks", JSON.stringify(data));

				// update state
				this.setState({
					...this.state,
					tasks: data,
				});
			})
			.catch((error) => console.error(error));
	}

	/**
	 * Returns the task list filtered by their status field
	 *
	 * @param {String} status value of status field to filter by
	 */
	filterByStatus(status) {
		return this.state.tasks.filter((task) => task["status"] === status);
	}

	render() {
		return (
			<div className={"columns is-mobile " + Style.columns}>
				<TaskList
					title="Backlog"
					tasks={this.filterByStatus("backlog")}
				></TaskList>
				<TaskList title="To do" tasks={this.filterByStatus("toDo")}></TaskList>
				<TaskList
					title="In progress"
					tasks={this.filterByStatus("inProgress")}
				></TaskList>
				<TaskList title="Done" tasks={this.filterByStatus("done")}></TaskList>
			</div>
		);
	}
}

export default Board;
