import React from "react";

import { Modal, Form, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import cancel from "@iconify/icons-ic/round-delete";
import save from "@iconify/icons-ic/round-save";

import Style from "../style/editor.module.sass";

class Editor extends React.Component {
	state = {
		task: this.props.task,
		newTaskStatus: this.props.newTaskStatus,
		members: this.props.members,
	};

	componentWillReceiveProps(nextProps) {
		// objects are equal if and only if they are perfect duplicates
		// i.e. same props and they all match
		if (this.state.task !== nextProps.task) {
			this.setState({
				...this.state,
				task: nextProps.task,
			});
		}
		if (this.state.newTaskStatus !== nextProps.newTaskStatus) {
			this.setState({
				...this.state,
				newTaskStatus: nextProps.newTaskStatus,
			});
		}
		if (this.state.members !== nextProps.members) {
			this.setState({
				...this.state,
				members: nextProps.members,
			});
		}
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			// use new task status to determine if add or edit
			if (!this.state.newTaskStatus) {
				this.props.editTask({
					...this.state.task,
					estimate: Math.abs(this.state.task.estimate),
				});
			} else {
				// add status
				const status = this.state.newTaskStatus;

				const newTask = {
					...this.state.task,
					status: status,
					estimate: Math.abs(this.state.task.estimate),
				};

				this.props.addTask(newTask);
			}
		}

		this.props.hideEditor();
	}

	_set(event) {
		const property = event.target.name;
		let value = event.target.value;

		if (property === "estimate" && Number(value) < 0)
			value = Math.abs(Number(value));

		const newTask = {
			...this.state.task,
			[property]: String(value),
		};

		this.setState({ task: newTask });
	}

	render() {
		return (
			<Modal
				show={this.props.show}
				// only allow closing with the buttons on the bottom
				closeOnBlur={false}
				closeOnEsc={false}
				showClose={false}
				onClose={() => this.closeDialog(false)}
			>
				<Modal.Card>
					<Modal.Card.Head showClose={false}>
						<Modal.Card.Title>
							<input
								type="text"
								placeholder="Enter title"
								value={this.state.task ? this.state.task.title : ""}
								name="title"
								className={Style.title}
								onChange={(e) => this._set(e)}
							/>
						</Modal.Card.Title>
					</Modal.Card.Head>
					<Modal.Card.Body>
						<Form.Field>
							<Form.Label>Description</Form.Label>
							<Form.Control>
								<Form.Textarea
									name="description"
									placeholder="Enter description"
									value={this.state.task ? this.state.task.description : ""}
									onChange={(e) => this._set(e)}
								/>
							</Form.Control>
						</Form.Field>
						<Form.Field>
							<Form.Label>Time Estimate</Form.Label>
							<Form.Control>
								<Form.Input
									name="estimate"
									placeholder="How long will this task take to do (in hours)?"
									value={this.state.task ? this.state.task.estimate : ""}
									onChange={(e) => this._set(e)}
									type="number"
									min="0"
								/>
							</Form.Control>
						</Form.Field>
						<Form.Field>
							<Form.Label>Assignee</Form.Label>
							<Form.Control>
								<Form.Select
									name="assignee"
									value={
										this.state.task
											? this.state.task.assignee || "unassigned"
											: "unassigned"
									}
									onChange={(e) => this._set(e)}
								>
									<option value={"unassigned"}>Unassigned</option>
									{this.state.members.length > 0
										? this.state.members.map((member) => (
												<option key={member.id} value={member.id}>
													{member.name}
												</option>
										  ))
										: null}
								</Form.Select>
							</Form.Control>
						</Form.Field>
					</Modal.Card.Body>
					<Modal.Card.Foot>
						<Button color="danger" onClick={() => this.closeDialog(false)}>
							<Icon size="small">
								<Iconify icon={cancel} width="100%" height="100%" />
							</Icon>
							<span>{this.state.newTaskStatus ? "Cancel" : "Discard"}</span>
						</Button>
						<Button
							color="success"
							className={Style.save}
							onClick={() => this.closeDialog(true)}
						>
							<Icon size="small">
								<Iconify icon={save} width="100%" height="100%" />
							</Icon>
							<span>{this.state.newTaskStatus ? "Add" : "Save"}</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}

export default Editor;
