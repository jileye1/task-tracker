import React from "react";
import { Doughnut, defaults } from "react-chartjs-2";

import { Box, Heading, Section } from "react-bulma-components";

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

<<<<<<< HEAD
	getTaskStatus(tasks) {
		const completTasks = tasks.filter((task) => task.status === "done")
			.length;
		const toDoTasks = tasks.filter((task) => task.status === "toDo").length;
		const inProgressTasks = tasks.filter((task) => task.status === "inProgress").length;
		this.setState({ complete: completTasks });
		this.setState({ toDo: toDoTasks });
		this.setState({ inProgress: inProgressTasks });
=======
	render() {
		const active = getActive();
>>>>>>> 3b6d63b6f07f37edd4cc13186e697eeb25c2b8c5

		const hasTasks =
			this.state.tasks &&
			this.state.tasks.filter(
				(task) => task.status !== "backlog" || task.status !== "archived"
			).length > 0;

<<<<<<< HEAD
	render() {
=======
>>>>>>> 3b6d63b6f07f37edd4cc13186e697eeb25c2b8c5
		return (
			<Page>
				<Section>
<<<<<<< HEAD
				<Container>
							<Doughnut
								data={[
									{
										data: [
											this.state.toDo,
											this.state.inProgress,
											this.state.complete
										],
										backgroundColor: [
											"rgba(100, 238, 79, 0.8)",
											"rgba(249, 123, 211, 0.8)",
											"rgba(209, 94, 247, 0.9)",
										],
										label: "Tasks remaining",
									},
								]}
								labels= {["To Do", "In Progress", "Done"]}
								options={{
									responsive: true,
									legend: {
										position: "top",
									},
									title: {
										display: true,
										text: "Tasks remaining chart",
									},
									animation: {
										animateScale: true,
										animateRotate: true,
									},
								}}
							/>
						</Container>
=======
					<Heading>Graphs</Heading>
					<Heading size={4}>
						{(active && active.title) || "Untitled Project"}
					</Heading>

					{!hasTasks && (
						<p>
							You have no active tasks. Add or move tasks to the <b>To do</b>,{" "}
							<b>In progress</b>, or <b>Done</b> columns to generate graphs.
						</p>
					)}

					{hasTasks && (
						<>
							<Box className={Style.graph}>
								<Heading size={5}>Task status</Heading>
								<TaskStatus tasks={this.state.tasks} />
							</Box>
							<Box className={Style.graph}>
								<Heading size={5}>Time share</Heading>
								<TimeShare
									tasks={this.state.tasks}
									members={this.state.members}
								/>
							</Box>
						</>
					)}
>>>>>>> 3b6d63b6f07f37edd4cc13186e697eeb25c2b8c5
				</Section>
			</Page>
		);
	}
}
