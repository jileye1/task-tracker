import React from "react";

import { Modal, Form, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";

import Style from "./style/viewer.module.sass";

export default class Viewer extends React.Component {
	render() {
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
					<Modal.Card.Body>
						<p>{this.props.task && this.props.task.description}</p>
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
