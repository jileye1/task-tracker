import React from "react";
import { Doughnut } from "react-chartjs-2";

export default class TimeShare extends React.Component {
	getTaskStatus() {
		let data = [0, 0, 0];

		if (this.props.tasks && this.props.tasks.length > 0) {
			const toDoTasks = this.props.tasks.filter(
				(task) => task.status === "toDo"
			).length;
			const inProgressTasks = this.props.tasks.filter(
				(task) => task.status === "inProgress"
			).length;
			const completeTasks = this.props.tasks.filter(
				(task) => task.status === "done"
			).length;

			data = [toDoTasks, inProgressTasks, completeTasks];
		}

		return data;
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

		const noActiveTasks =
			this.getTaskStatus().reduce((acc, value) => acc + value, 0) === 0;

		return (
			<>
				{noActiveTasks ? (
					<p className="has-text-centered">
						<b>No active tasks.</b>
					</p>
				) : (
					<Doughnut
						data={taskStatusData}
						options={{
							responsive: true,
							legend: {
								position: "top",
							},
							animation: {
								animateScale: true,
								animateRotate: true,
							},
						}}
					/>
				)}
			</>
		);
	}
}
