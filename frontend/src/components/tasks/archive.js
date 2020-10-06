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
					className={Style.button}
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
					// auto-hide if empty
					show={
						this.state.show && this.props.tasks && this.props.tasks.length > 0
					}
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
									<Task
										key={task.id}
										task={task}
										moveTask={this.props.moveTask}
										deleteTask={this.props.deleteTask}
										archived={true}
									></Task>
								))}
						</Section>
					</Modal.Content>
				</Modal>
			</>
		);
	}
}
