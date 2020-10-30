import React from "react";
import { v4 as uuidv4 } from "uuid";

import {
	Modal,
	Button,
	Form,
	Icon,
	Heading,
	Content,
} from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";
import add from "@iconify/icons-ic/round-add";

import { getOrFetch } from "../../lib/people/getDetails";

import Timelog from "./timelog";
import Avatar from "../people/avatar";

import Style from "./style/viewer.module.sass";

export default class Viewer extends React.Component {
	state = {
		tlInput: "",
		showAddTime: false,
	};

	getOrFetch(uuid) {
		return (
			this.props.members.find((member) => member.id === uuid) ||
			getOrFetch(uuid)
		);
	}

	_set(event) {
		const property = event.target.name;
		let value = event.target.value;

		if (Number(value) < 0) value = Math.abs(value);

		this.setState({ tlInput: value });
	}

	openForm() {
		this.setState({ showAddTime: true });
	}

	closeForm() {
		this.setState({ showAddTime: false, tlInput: "" });
	}

	addTime() {
		// get time from state: make it non-negative
		const time = Math.abs(this.state.tlInput);

		// get current task
		const task = this.props.task;

		// get the time log
		const timelog = task.timelog;

		// get current user ID
		const userId = this.props.account.accountIdentifier;

		// make new entry
		const newEntry = {
			id: uuidv4(),
			member: userId,
			amount: time,
			ts: new Date().getTime(),
		};

		let newTimelog;

		if (timelog && timelog.length > 0) {
			// add to start of timelog
			newTimelog = [newEntry].concat(timelog);
		} else {
			// create time log with this new time
			newTimelog = [newEntry];
		}

		const newTask = {
			...task,
			timelog: newTimelog,
		};

		// call an edit
		this.props.editLog(newTask);

		// close the form
		this.closeForm();
	}

	deleteTime(entryToDelete) {
		// get task
		const task = this.props.task;

		// get time log
		const timelog = task.timelog;

		if (timelog) {
			// remove this task
			const filtered = timelog.filter((entry) => entry.id !== entryToDelete.id);

			// new timelog
			const newTimelog = filtered.length > 0 ? filtered : undefined;

			// new task
			const newTask = {
				...task,
				timelog: newTimelog,
			};

			// call edit
			this.props.editLog(newTask);
		}
		// if no timelog: do nothing
	}

	render() {
		const hasAssignee = this.props.task && this.props.task.assignee;

		return (
			<Modal
				show={this.props.show}
				closeOnBlur={true}
				closeOnEsc={true}
				showClose={true}
				onClose={this.props.hideView}
			>
				<Modal.Card>
					<Modal.Card.Head showClose={false}>
						<Modal.Card.Title>
							{this.props.task && this.props.task.title}
						</Modal.Card.Title>
					</Modal.Card.Head>
					<Modal.Card.Body className={Style.body}>
						<Content>
							<h4>Description</h4>
							<p>
								{(this.props.task && this.props.task.description) ||
									"No description."}
							</p>
						</Content>
						{hasAssignee && (
							<>
								<Heading size={5}>Assignee</Heading>
								<div className={Style.assignee}>
									<Avatar
										size={32}
										className={Style.avatar}
										person={this.getOrFetch(this.props.task.assignee)}
									/>
									<span className={Style.assigneeName}>
										{this.getOrFetch(this.props.task.assignee).name}
									</span>
								</div>
							</>
						)}
						{hasAssignee && <Heading size={5}>Time log</Heading>}

						{hasAssignee && (
							<div className={Style.formContainer}>
								{this.state.showAddTime ? (
									<Form.Field className={`${Style.form} has-addons`}>
										<Form.Control>
											<Form.Input
												type="number"
												placeholder="Time spent (in hours)"
												value={this.state.tlInput || ""}
												onChange={this._set.bind(this)}
												min="0"
											/>
										</Form.Control>
										<Form.Control>
											<Button onClick={this.closeForm.bind(this)}>
												<Icon>
													<Iconify icon={close} width="100%" height="100%" />
												</Icon>
												<span>Cancel</span>
											</Button>
										</Form.Control>
										<Form.Control>
											<Button color="success" onClick={this.addTime.bind(this)}>
												<Icon>
													<Iconify icon={add} width="100%" height="100%" />
												</Icon>
												<span>Add</span>
											</Button>
										</Form.Control>
									</Form.Field>
								) : (
									<Button color="light" onClick={this.openForm.bind(this)}>
										<Icon>
											<Iconify icon={add} width="100%" height="100%" />
										</Icon>
										<span>Add time</span>
									</Button>
								)}
							</div>
						)}

						{hasAssignee && this.props.task.timelog && (
							<Timelog
								times={this.props.task && this.props.task.timelog}
								deleter={this.deleteTime.bind(this)}
							/>
						)}
					</Modal.Card.Body>
					<Modal.Card.Foot>
						<Button color="danger" onClick={this.props.hideView}>
							<Icon size="small">
								<Iconify icon={close} width="100%" height="100%" />
							</Icon>
							<span>Close</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}
