import React from "react";

import { Modal, Form, Button, Card, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import cancel from "@iconify/icons-ic/round-delete";
import save from "@iconify/icons-ic/round-save";

import InputField from "../elements/inputField";
import Style from "../style/dialog.module.sass";
import ClickButton from "../elements/clickButton";

class Editor extends React.Component {
	state = {
		task: this.props.task,
		show: false,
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
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			if (this.props.task) {
				// Code to update task goes here
			} else {
				// Code to add new task goes here
			}
		}

		this.close();
	}

	open = () => this.setState({ ...this.state, show: true });
	close = () => this.setState({ ...this.state, show: false });

	_set(event) {
		const property = event.target.name;
		const value = event.target.value;

		const newTask = {
			...this.state.task,
			[property]: value,
		};

		// modify task state
		this.setState({ ...this.state, task: newTask });
	}

	render() {
		return (
			<Modal
				show={this.state.show}
				// only allow closing with the buttons on the bottom
				closeOnBlur={false}
				closeOnEsc={false}
				showClose={false}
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
						<div>
							<Form.Field>
								<Form.Label>Description</Form.Label>
								<Form.Control>
									<Form.Textarea
										name="description"
										placeholder="Enter description"
										value={this.state.task ? this.state.task.description : ""}
									/>
								</Form.Control>
							</Form.Field>
						</div>
					</Modal.Card.Body>
					<Modal.Card.Foot>
						<Button color="danger" onClick={() => this.closeDialog(false)}>
							<Icon size="small">
								<Iconify icon={cancel} width="100%" height="100%" />
							</Icon>
							<span>{this.props.task ? "Discard" : "Cancel"}</span>
						</Button>
						<Button
							color="success"
							className={Style.save}
							onClick={() => this.closeDialog(true)}
						>
							<Icon size="small">
								<Iconify icon={save} width="100%" height="100%" />
							</Icon>
							<span>{this.props.task ? "Save" : "Add"}</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}

export default Editor;
