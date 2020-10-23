import React from "react";

import { Modal, Button, Icon, Heading } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import cancel from "@iconify/icons-ic/round-delete";
import back from "@iconify/icons-ic/round-cancel";

import Style from "./style/projectEditor.module.sass";

export default class ProjectEditor extends React.Component {
	render() {
		return (
			<Modal
				show={this.props.show}
				// only allow closing with the buttons on the bottom
				closeOnBlur={false}
				closeOnEsc={false}
				showClose={false}
				onClose={this.props.hideModal}
			>
				<Modal.Card>
					<Modal.Card.Head showClose={false}>
						<Modal.Card.Title>
							<Heading size={4}>Confirm deletion</Heading>
						</Modal.Card.Title>
					</Modal.Card.Head>
					<Modal.Card.Body>
						<p>
							Are you sure you want to delete the following project:{" "}
							{this.props.project.title}?
						</p>
					</Modal.Card.Body>
					<Modal.Card.Foot>
						<Button color="info" onClick={this.props.hideModal}>
							<Icon size="small">
								<Iconify icon={back} width="100%" height="100%" />
							</Icon>
							<span>{"Cancel"}</span>
						</Button>
						<Button
							color="danger"
							className={Style.save}
							onClick={this.props.confirm}
						>
							<Icon size="small">
								<Iconify icon={cancel} width="100%" height="100%" />
							</Icon>
							<span>{"Delete"}</span>
						</Button>
					</Modal.Card.Foot>
				</Modal.Card>
			</Modal>
		);
	}
}
