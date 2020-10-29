import React from "react";

import { Modal, Button, Icon, Heading, Content } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";

import getDetails from "../../lib/people/getDetails";

import Timelog from "./timelog2";
import Avatar from "../people/avatar";

import Style from "./style/viewer.module.sass";

export default class Viewer extends React.Component {
	getDetails(uuid) {
		return (
			this.props.members.find((member) => member.id === uuid) ||
			getDetails(uuid)
		);
	}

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
						<Content>
							<h4>Description</h4>
							<p>{this.props.task && this.props.task.description}</p>
						</Content>
						{this.props.task && this.props.task.assignee && (
							<>
								<Heading size={5}>Assignee</Heading>
								<div className={Style.assignee}>
									<Avatar
										size={32}
										className={Style.avatar}
										person={this.getDetails(this.props.task.assignee)}
									/>
									<span className={Style.assigneeName}>
										{this.getDetails(this.props.task.assignee).name}
									</span>
								</div>
							</>
						)}
						<Heading size={5}>Time log</Heading>
						<Timelog times={this.props.task && this.props.task.timelog} />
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
