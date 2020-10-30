import React from "react";

import { Box, Heading, Section, Columns, Table } from "react-bulma-components";

// layout
import Page from "../layout/page";

// import API
import API from "../../api";
import { getActive } from "../../lib/projects";
import { getTasksFromStorage } from "../../lib/tasks/get";
import { getFromStorage } from "../../lib/people/getDetails";

// components
import TimeShare from "../graphs/timeshare";
import TaskStatus from "../graphs/taskStatus";
import Summary from "../projects/taskSummary";
import Person from "../people/person";

import Style from "./style/graphs.module.sass";

export default class Graphs extends React.Component {
	state = {
		tasks: [],
		members: [],
	};

	componentDidMount() {
		// get members
		const project = getActive();

		let members = [];

		project.members.forEach((member) => {
			// add member
			const details = getFromStorage(member.id);

			if (details) members.push(details);
			else {
				// call API
				API.getUser(member.id).then((data) => {
					if (data) this.setState({ members: this.state.members.concat(data) });
				});
			}
		});

		this.setState({ members: members });

		this.getProjectTasks();
	}

	getProjectTasks() {
		const activeProj = getActive();
		const projectId = activeProj.id;

		const stored = getTasksFromStorage(projectId);

		if (stored) {
			this.setState({ tasks: stored });
		}

		API.fetchTasks(projectId).then((tasks) => {
			if (tasks && tasks.length >= 0) {
				this.setState({ tasks: tasks }, () => this.getTaskStatus(tasks));
			}
		});
	}

	getTaskStatus(tasks) {
		const completTasks = tasks.filter((task) => task.status === "done").length;
		const toDoTasks = tasks.filter((task) => task.status === "toDo").length;
		const inProgressTasks = tasks.filter((task) => task.status === "inProgress")
			.length;
		this.setState({ complete: completTasks });
		this.setState({ toDo: toDoTasks });
		this.setState({ inProgress: inProgressTasks });

		const hasTasks =
			this.state.tasks &&
			this.state.tasks.filter(
				(task) => task.status !== "backlog" || task.status !== "archived"
			).length > 0;
	}

	render() {
		const active = getActive();

		const hasTasks =
			this.state.tasks &&
			this.state.tasks.filter(
				(task) => task.status !== "backlog" || task.status !== "archived"
			).length > 0;

		return (
			<Page>
				<Section>
					<Heading>Graphs</Heading>

					{!hasTasks && (
						<p>
							You have no active tasks. Add or move tasks to the <b>To do</b>,{" "}
							<b>In progress</b>, or <b>Done</b> columns to generate graphs.
						</p>
					)}

					{hasTasks && (
						<Columns>
							<Columns.Column narrow>
								<Box className={Style.graph}>
									<Heading size={5}>Task status</Heading>
									<TaskStatus tasks={this.state.tasks} />
									<Summary
										center
										tasks={this.state.tasks}
										className={Style.tasks}
										canCollapse={false}
									/>
								</Box>
							</Columns.Column>
							<Columns.Column narrow>
								<Box className={Style.graph}>
									<Heading size={5}>Time share (hours)</Heading>
									<TimeShare
										tasks={this.state.tasks}
										members={this.state.members}
										data
									/>
								</Box>
							</Columns.Column>
						</Columns>
					)}
				</Section>
			</Page>
		);
	}
}
