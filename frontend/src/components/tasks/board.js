import React from "react";
import TaskList from "./taskList";

import Style from "../style/board.module.sass";

class Board extends React.Component {
	/**
	 * Returns the task list filtered by their status field
	 *
	 * @param {String} status value of status field to filter by
	 */
	filterByStatus(status) {
		return this.props.tasks.filter((task) => task["status"] === status);
	}

	render() {
		const columns = [
			{
				title: "Backlog",
				prop: "backlog",
			},
			{
				title: "To do",
				prop: "toDo",
			},
			{
				title: "In progress",
				prop: "inProgress",
			},
			{
				title: "Done",
				prop: "done",
			},
		];

		return (
			<div className={"columns is-mobile " + Style.columns}>
				{columns.map((column) => (
					<TaskList
						title={column.title}
						key={column.prop}
						tasks={this.filterByStatus(column.prop)}
						editTask={this.props.editTask}
						addTask={() => this.props.addTask(column.prop)}
						archiveTask={this.props.archiveTask}
						moveTask={this.props.moveTask}
						viewTask={this.props.viewTask}
					></TaskList>
				))}
			</div>
		);
	}
}

export default Board;
