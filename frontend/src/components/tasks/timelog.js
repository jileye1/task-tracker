import React from "react";

import { Table, Dropdown, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";

import { getOrFetch } from "../../lib/people/getDetails";
import Actions from "./timelogActions";

import Style from "./style/timelog.module.sass";

export default class Timelog extends React.Component {
	formatTime(ts) {
		const date = new Date(ts);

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
					{this.props.times &&
						this.props.times.map((entry) => (
							<tr key={entry.id}>
								<td>{this.formatTime(entry.ts)}</td>
								<td>{getOrFetch(entry.member).name}</td>
								<td>{entry.amount}</td>
								<td>
									<Actions deleter={() => this.props.deleter(entry)} />
								</td>
							</tr>
						))}
				</tbody>
			</Table>
		);
	}
}
