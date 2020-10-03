import React, { useEffect, useState } from "react";
import config from "../../config";
import TaskList from "./taskList";
import Archive from "./archive";

import Style from "../style/board.module.sass";

class Board extends React.Component {
	constructor(props) {
		super(props);
	}

	/**
	 * Returns the task list filtered by their status field
	 *
	 * @param {String} status value of status field to filter by
	 */
	filterByStatus(status) {
		return this.props.tasks.filter((task) => task["status"] === status);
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
