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

	/**
	 * Generates colours based on a gradient pallette.
	 *
	 * Code credit:
	 *
	 * https://stackoverflow.com/questions/28828915/how-set-color-family-to-pie-chart-in-chart-js/48589545#48589545
	 *
	 * @author Conny Olsson on StackOverflow
	 * @param {*} amount number of colours to compute
	 */
	colours(amount) {
		// gradient to get colours from
		const gradient = {
			0: [203, 102, 124, 1],
			100: [187, 68, 170, 1],
		};

		//Get a sorted array of the gradient keys
		const gradientKeys = Object.keys(gradient);
		gradientKeys.sort(function (a, b) {
			return a - b;
		});

		// generate colours
		const chartColors = [];

		for (let i = 0; i < amount; i++) {
			const gradientIndex = (i + 1) * (100 / (amount + 1));

			for (let j = 0; j < gradientKeys.length; j++) {
				const gradientKey = gradientKeys[j];

				if (gradientIndex === gradientKey) {
					//Exact match with a gradient key - just get that color
					chartColors[i] = `rgba(${gradient[gradientKey].toString()})`;
					break;
				} else if (gradientIndex < gradientKey) {
					// not found: generate a colour in the middle
					const prevKey = gradientKeys[j - 1];
					const midIndex = (gradientIndex - prevKey) / (gradientKey - prevKey);

					const color = [];

					// loop the 4 colour values
					for (let k = 0; k < 4; k++) {
						color[k] =
							gradient[prevKey][k] -
							(gradient[prevKey][k] - gradient[gradientKey][k]) * midIndex;

						// rgb must be ints, so round the first 3
						if (k < 3) color[k] = Math.round(color[k]);
					}
					chartColors[i] = `rgba(${color.toString()})`;
					break;
				}
			}
		}

		return chartColors;
	}

	getTimeShare() {
		// get tasks
		const tasks = this.state.tasks;

		let tallies = {};

		const members = this.state.members;

		if (tasks && members && tasks.length > 0 && members.length > 0) {
			members.forEach((member) => {
				tallies[member.id] = 0;
			});

			// tally up times
			tasks.forEach((task) => {
				const log = task.timelog;

				if (log)
					log.forEach((entry) => {
						tallies[entry.member] += Number(entry.amount);
					});
			});

			// make an array
			return Object.values(tallies);
		}
	}

	render() {
		const taskStatusData = {
			labels: ["To Do", "In Progress", "Done"],
			datasets: [
				{
					data: this.getTaskStatus(),
					backgroundColor: ["#faaf", "#feaf", "#afcf"],
					borderWidth: 2,
				},
			],
		};

		const active = getActive();

		const timeShareData = {
			labels: this.state.members
				? this.state.members.map((member) => member.name || "Unknown")
				: [],
			datasets: [
				{
					data: this.getTimeShare(),
					backgroundColor: this.colours(
						this.state.members && this.state.members.length
					),
					borderWidth: 2,
				},
			],
		};

		return (
			<Page>
				<Section>
					<Heading>Graphs</Heading>
					<Heading size={4}>
						{(active && active.title) || "Untitled Project"}
					</Heading>
					<Box className={Style.graph}>
						<Doughnut
							data={taskStatusData}
							options={{
								responsive: true,
								legend: {
									position: "top",
								},
								title: {
									display: true,
									text: "Task Status",
								},
								animation: {
									animateScale: true,
									animateRotate: true,
								},
							}}
						/>
					</Box>
					<Box className={Style.graph}>
						<Doughnut
							data={timeShareData}
							options={{
								responsive: true,
								legend: {
									position: "top",
								},
								title: {
									display: true,
									text: "Time Share",
								},
								animation: {
									animateScale: true,
									animateRotate: true,
								},
							}}
						/>
					</Box>
				</Section>
			</Page>
		);
	}
}
