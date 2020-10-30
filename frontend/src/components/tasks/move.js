import React from "react";

import {
	Modal,
	Heading,
	Section,
	Button,
	Icon,
	Columns,
} from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";

import Style from "../style/move.module.sass";

// Creating the archive button to view tasks that have been archived
export default class MoveModal extends React.Component {
	statusMatch(current) {
		return current === (this.props.task ? this.props.task.status : null);
	}

	move(destination) {
		// perform move
		this.props.move(this.props.task, destination);

		// remove this modal
		this.props.hide();
	}

	render() {
		const destinations = [
			{
				name: "backlog",
				label: "Backlog",
			},
			{
				name: "toDo",
				label: "To do",
			},
			{
				name: "inProgress",
				label: "In progress",
			},
			{
				name: "done",
				label: "Done",
			},
		];

		return (
			<Modal
				show={this.props.show}
				closeOnBlur
				showClose={false}
				closeOnEsc
				onClose={this.props.hide}
			>
				<Modal.Content>
					<Section className={Style.popup}>
						<Columns breakpoint="mobile">
							<Columns.Column>
								<Heading>Move task</Heading>
							</Columns.Column>
							<Columns.Column narrow>
								<Button color="danger" size="small" onClick={this.props.hide}>
									<Icon>
										<Iconify icon={close} height="100%" width="100%" />
									</Icon>
								</Button>
							</Columns.Column>
						</Columns>
						{destinations.map((destination) => (
							<Button
								fullwidth
								className={Style.button}
								size="large"
								color={this.statusMatch(destination.name) ? "white" : "light"}
								disabled={this.statusMatch(destination.name)}
								onClick={() => this.move(destination.name)}
								key={destination.name}
							>
								{destination.label}
							</Button>
						))}
					</Section>
				</Modal.Content>
			</Modal>
		);
	}
}
