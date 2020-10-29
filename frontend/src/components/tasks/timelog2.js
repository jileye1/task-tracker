import React from "react";

import { Table, Dropdown, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";

import getDetails from "../../lib/people/getDetails";

import Style from "./style/timelog.module.sass";

export default class Timelog extends React.Component {
	formatTime(ts) {
		// convert UNIX timestamp to ES timestamp
		const date = new Date(ts * 1000);

		// get current date
		const current = new Date();
		const isCurrentYear = current.getFullYear() === date.getFullYear();

		// strip name of the day
		let dateString = date.toDateString().slice(4);

		if (isCurrentYear) {
			// strip the year
			dateString = dateString.slice(0, dateString.length - 5);
		}

		return dateString;
	}

	render() {
		return (
			<Table className={Style.table}>
				<thead>
					<tr>
						<th>Entered</th>
						<th>Member</th>
						<th>
							<abbr title="Time in hours">Time</abbr>
						</th>
						<th>Actions</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>{this.formatTime(1603946437)}</td>
						<td>{getDetails("486818a4-2e2c-44f5-835c-ed6e8ed983ef").name}</td>
						<td>3</td>
						<td>actions tbd</td>
					</tr>
					{/* {this.props.times &&
						this.props.times.map((time) => (
							<tr key={time.id}>
								<td>{getDetails(time.member)}</td>
								<td>{time.amount}</td>
								<td>{time.ts}</td>
								<td>actions tbd</td>
							</tr>
						))} */}
				</tbody>
			</Table>
		);
	}
}
