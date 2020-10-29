import React from "react";
import { Doughnut, defaults } from "react-chartjs-2";

import { Container, Hero, Heading, Section } from "react-bulma-components";

// layout
import Page from "../layout/page";

// import API
import API from "../../api";
import { getActive } from "../../lib/projects";

export default class Graphs extends React.Component {
	state = {
		tasks: [],
		complete: 3,
		toDo: 6,
		inProgress: 4,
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

	getProjectTasks() {
		const activeProj = getActive();
		const projectId = activeProj.id;

		API.fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object" && tasks.length >= 0) {
				this.setState({ tasks: tasks });
			}
		});
	}

	getTaskStatus(tasks) {
		const completTasks = tasks.filter((task) => task.status === "done")
			.length;
		const toDoTasks = tasks.filter((tasks) => task.status === "toDo").length;
		const inProgressTasks = tasks.filter((tasks) => task.status === "inProgress").length;
		this.setState({ complete: completTasks });
		this.setState({ toDo: toDoTasks });
		this.setState({ inProgress: inProgressTasks });

	}

	render() {
		this.getTaskStatus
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
								],
								labels= ["To Do", "In Progress", "Done"]}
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
