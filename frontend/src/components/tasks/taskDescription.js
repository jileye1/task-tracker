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

import Task from "../tasks/task";
import Timelog from "../tasks/timelog";
import TimelogTable from "../tasks/timelogTable"

import Style from "../style/taskdescription.module.sass";

// Creating button to view tasks information
export default class TaskDescription extends React.Component {
	state = {
		show: false,
	};

	open = () => this.setState({ show: true });
	close = () => this.setState({ show: false });

	render() {
		return (
			<>
				<Button
					fullwidth
					className={Style.button}
					color="white"
					onClick={this.open}
				>
					<span>More Info...</span>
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
									<Heading>More Info...</Heading>
								</Columns.Column>
								<Columns.Column narrow>
									<Button color="danger" size="small" onClick={this.close}>
										<Icon>
											<Iconify icon={close} height="100%" width="100%" />
										</Icon>
									</Button>
								</Columns.Column>
							</Columns>
							{/* {this.props.task &&
								this.props.task.timelog &&
								this.props.task.timelog.map((timelog) => <p>{timelog}</p>)} */}
							{/* <Timelog></Timelog> */}
							<TimelogTable></TimelogTable>
						</Section>
					</Modal.Content>
				</Modal>
			</>
		);
	}
}
