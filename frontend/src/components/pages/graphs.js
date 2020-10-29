import React from "react";
import { Doughnut, defaults } from "react-chartjs-2";

import { Container, Hero, Heading, Section } from "react-bulma-components";

// layout
import Page from "../layout/page";

// import API
import API from "../../api";
import { getActive } from "../../lib/projects";
import { getTasksFromStorage } from "../../lib/tasks/get";
import task from "../tasks/task";

export default class Graphs extends React.Component {
	state = {
		tasks: [],
		dummyData: {
			datasets: [
				{
					data: [2, 6, 1],
					backgroundColor: [
						"rgba(100, 238, 79, 0.8)",
						"rgba(249, 123, 211, 0.8)",
						"rgba(209, 94, 247, 0.9)",
					],
					label: "Tasks remaining",
				},
			],
			labels: ["To Do", "In Progress", "Done"],
		},
	};

	componentDidMount() {
		this.getProjectTasks();
	}

	getProjectTasks() {
		const activeProj = getActive();
		const projectId = activeProj.id;

		const stored = getTasksFromStorage(projectId);

		if (stored) {
			this.setState({ tasks: stored }, () => this.getTaskStatus(stored));
		}

		API.fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object" && tasks.length >= 0) {
				this.setState({ tasks: tasks }, () => this.getTaskStatus(tasks));
			}
		});
	}

	getTaskStatus() {
		let data = [0, 0, 0];

		if (this.state.tasks && this.state.tasks.length > 0) {
			const toDoTasks = this.state.tasks.filter(
				(task) => task.status === "toDo"
			).length;
			const inProgressTasks = this.state.tasks.filter(
				(task) => task.status === "inProgress"
			).length;
			const completeTasks = this.state.tasks.filter(
				(task) => task.status === "done"
			).length;

			data = [toDoTasks, inProgressTasks, completeTasks];
		}

		return data;
	}

	render() {
		const data = {
			labels: ["To Do", "In Progress", "Done"],
			datasets: [
				{
					label: "Tasks remaining",
					data: this.getTaskStatus(),
					backgroundColor: ["#faaf", "#feaf", "#afcf"],
					borderWidth: 0,
				},
			],
		};

		return (
			<Page>
				<Hero color="info">
					<Hero.Body>
						<Container>
							<Heading>Tasks Remaining</Heading>
							<Heading subtitle size={5}>
								The graphs page will be here when work on it begins.
							</Heading>
						</Container>
					</Hero.Body>
				</Hero>
				<Section>
					<Container>
						<Doughnut
							data={data}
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
				</Section>
			</Page>
		);
	}
}
