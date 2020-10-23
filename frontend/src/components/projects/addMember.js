import React from "react";

import { Modal, Button, Icon, Heading, Form } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import cancel from "@iconify/icons-ic/round-cancel";
import add from "@iconify/icons-ic/round-person-add";

import Style from "./style/projectEditor.module.sass";

export default class ProjectEditor extends React.Component {
	state = {
		email: this.props.newMemberEmail,
	};

	componentWillReceiveProps(nextProps) {
		if (this.state.email !== nextProps.email) {
			this.setState({
				email: nextProps.email,
			});
		}
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			this.props.add(this.state.email);
		} else this.props.hideModal();
	}

	_set(event) {
		const value = event.target.value;

		this.setState({
			email: value,
		});
	}

	helpMsg(status) {
		const Elem = ({ children }) => (
			<Form.Help color={this.helpColour(status)}>{children}</Form.Help>
		);

		let message = "";

		switch (status) {
			case "unauthorised":
				message =
					"You aren't allowed to add new members. Please consult with your project admin.";
				break;
			case "notfound":
				message = "We couldn't find anyone with this email.";
				break;
			case "unexpected":
				message =
					"The server has given a very unusual response. Contact the developers.";
				break;
			case "exists":
				message = "This user is already a member of your project.";
				break;
			case "blocked":
				message =
					"Your development instance of Azure Functions is not running.";
				break;

			default:
				message = "";
				break;
		}

		return <Elem>{message}</Elem>;
	}

	helpColour(status) {
		let colour;

		switch (status) {
			case "notfound":
				colour = "warning";
				break;
			case "unauthorised":
				colour = "warning";
				break;
			case "exists":
				colour = "info";
				break;

			default:
				colour = "danger";
				break;
		}

		return colour;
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
						<Modal.Card.Title>Add a project member</Modal.Card.Title>
					</Modal.Card.Head>
					<Modal.Card.Body>
						<Form.Field>
							<Form.Label>Email</Form.Label>
							<Form.Control>
								<Form.Input
									color={
										this.props.status
											? this.helpColour(this.props.status)
											: null
									}
									type="email"
									placeholder="Enter an email"
									value={this.state.email || ""}
									onChange={this._set.bind(this)}
								/>
							</Form.Control>
							{this.props.status && this.helpMsg(this.props.status)}
						</Form.Field>
					</Modal.Card.Body>
					<Modal.Card.Foot>
						<Button color="danger" onClick={() => this.closeDialog(false)}>
							<Icon size="small">
								<Iconify icon={cancel} width="100%" height="100%" />
							</Icon>
							<span>Cancel</span>
						</Button>
						<Button
							color="success"
							className={Style.save}
							onClick={() => this.closeDialog(true)}
						>
							<Icon size="small">
								<Iconify icon={add} width="100%" height="100%" />
							</Icon>
							<span>Add</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}
