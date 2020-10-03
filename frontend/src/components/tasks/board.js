import React, { useEffect, useState } from "react";
import config from "../../config";
import TaskList from "./taskList";
import Archive from "./archive";

import Style from "../style/board.module.sass";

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
	fetchTasks() {
		// get auth details
		this.props.msal
			.acquireTokenSilent({
				scopes: config.auth.apiScopes,
			})
			.then((token) => {
				const projectId = "951bc569-0981-45af-a10c-a5fc61ab72f7";

				// get data
				fetch(`${config.apiUrl}/test-fetch-tasks?projectId=${projectId}`, {
					method: "GET",
					credentials: "include",
					headers: {
						Authorization: `Bearer ${token.accessToken}`,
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
			})
			.catch((error) => console.log("Waiting on token acquisition..."));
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
