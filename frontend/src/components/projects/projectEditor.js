import React from "react";

import { Modal, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import cancel from "@iconify/icons-ic/round-delete";
import save from "@iconify/icons-ic/round-save";

import Style from "./style/projectEditor.module.sass";

export default class ProjectEditor extends React.Component {
	state = {
		project: this.props.project,
	};

	componentWillReceiveProps(nextProps) {
		// objects are equal if and only if they are perfect duplicates
		// i.e. same props and they all match
		if (this.state.project !== nextProps.project) {
			this.setState({
				...this.state,
				project: nextProps.project,
			});
		}
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			this.props.updater(this.state.project);
		}

		// clear state
		this.setState({ project: { title: "" } });

		this.props.hideModal();
	}

	_set(event) {
		const value = event.target.value;

		this.setState({
			project: {
				...this.state.project,
				title: value,
			},
		});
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
								value={this.state.project ? this.state.project.title : ""}
								name="title"
								className={Style.title}
								onChange={(e) => this._set(e)}
							/>
						</Modal.Card.Title>
					</Modal.Card.Head>
					<Modal.Card.Foot>
						<Button color="danger" onClick={() => this.closeDialog(false)}>
							<Icon size="small">
								<Iconify icon={cancel} width="100%" height="100%" />
							</Icon>
							<span>{"Cancel"}</span>
						</Button>
						<Button
							color="success"
							className={Style.save}
							onClick={() => this.closeDialog(true)}
						>
							<Icon size="small">
								<Iconify icon={save} width="100%" height="100%" />
							</Icon>
							<span>{this.props.edit ? "Update" : "Create"}</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}
