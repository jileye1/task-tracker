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
import archive from "@iconify/icons-ic/round-archive";
import close from "@iconify/icons-ic/round-close";

import Task from "../tasks/task";

import Style from "../style/archive.module.sass";

const tasks = [
	{
		id: 4,
		title: `Task 4`,
		description: "Lorem ipsum...",
	},
	{
		id: 7,
		title: `Task 7`,
		description: "Lorem ipsum...",
	},
	{
		id: 8,
		title: `Task 8`,
		description: "Lorem ipsum...",
	},
	{
		id: 12,
		title: `Task 12`,
		description: "Lorem ipsum...",
	},
	{
		id: 23,
		title: `Task 23`,
		description: "Lorem ipsum...",
	},
];

// Creating the archive button to view tasks that have been archived
export default class Archive extends React.Component {
	state = {
		show: false,
	};

	open = () => this.setState({ show: true });
	close = () => this.setState({ show: false });

	render() {
		return (
			<>
				<Button
					disabled={this.props.tasks.length <= 0}
					color="primary"
					onClick={this.open}
				>
					<Icon>
						<Iconify icon={archive} width="100%" height="100%" />
					</Icon>
					<span>Archive</span>
				</Button>
				<Modal
					show={this.state.show}
					closeOnBlur
					showClose={false}
					closeOnEsc
					onClose={this.close}
				>
					<Modal.Content>
						<Section className={Style.popup}>
							<Columns>
								<Columns.Column>
									<Heading>Archive</Heading>
								</Columns.Column>
								<Columns.Column narrow>
									<Button color="danger" size="small" onClick={this.close}>
										<Icon>
											<Iconify icon={close} height="100%" width="100%" />
										</Icon>
									</Button>
								</Columns.Column>
							</Columns>
							{this.props.tasks &&
								this.props.tasks.map((task) => (
									<Task key={task.id} task={task}></Task>
								))}
						</Section>
					</Modal.Content>
				</Modal>
			</>
		);
	}
}
