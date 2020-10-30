import React from "react";
import { Doughnut } from "react-chartjs-2";

import { Table } from "react-bulma-components";
import Person from "../people/person";

import Style from "./style/timeshare.module.sass";

export default class TimeShare extends React.Component {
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

	getTimeShare(indexed = false) {
		// get tasks
		const tasks = this.props.tasks;

		let tallies = {};

		const members = this.props.members;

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
			return indexed ? tallies : Object.values(tallies);
		}
	}

	render() {
		const memberTimes = this.getTimeShare(true);
		const memberTimesArray = this.getTimeShare(false);

		const timeShareData = {
			labels: this.props.members
				? this.props.members.map((member) => member.name || "Unknown")
				: [],
			datasets: [
				{
					data: memberTimesArray,
					backgroundColor: this.colours(
						this.props.members && this.props.members.length
					),
					borderWidth: 2,
				},
			],
		};

		const blank =
			timeShareData.datasets[0].data.reduce((acc, cur) => acc + cur, 0) === 0;

		return (
			<>
				{blank ? (
					<p>
						No time logs: add time log entries to tasks to generate a time share
						graph.
					</p>
				) : (
					<>
						<Doughnut
							data={timeShareData}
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
						{this.props.data &&
							this.props.members &&
							this.props.members.length > 0 && (
								<Table className={Style.table}>
									<thead>
										<th>Member</th>
										<th>
											<abbr title="Time in hours">Time</abbr>
										</th>
									</thead>
									<tbody>
										{this.props.members.map((member) => {
											const time = memberTimes[member.id];
											return (
												<tr>
													<td>
														<Person
															size={24}
															person={member}
															className={Style.person}
														/>
													</td>
													<td>{time}</td>
												</tr>
											);
										})}
									</tbody>
								</Table>
							)}
					</>
				)}
			</>
		);
	}
}
