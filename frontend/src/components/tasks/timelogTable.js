import React from 'react';

import { Table, Button, Columns, Heading, Modal, Icon, Form, Section } from 'react-bulma-components';
import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";
import cancel from "@iconify/icons-ic/round-delete";
import save from "@iconify/icons-ic/round-save";
import Style from "../style/taskdescription.module.sass";


export default class TimeLogTable extends React.Component {

    state = {
		show: false,
		timelog: [],
		task: this.props.task,
		newTaskStatus: this.props.newTaskStatus,
		members: this.props.members,
	};

	open = () => this.setState({ show: true });
    close = () => this.setState({ show: false });
    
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
				this.props.editTask(this.state.task);
			} else {
				// add status
				const status = this.state.newTaskStatus;

				const newTask = {
					...this.state.task,
					status: status,
				};

				this.props.addTask(newTask);
			}
		}

		this.props.hideTimelog();
	}

	_set(event) {
		const property = event.target.name;
		const value = event.target.value;

		const newTask = {
			...this.state.task,
			[property]: value,
		};

		this.setState({ task: newTask });
	}

    render() {
		return (
			<>
                <Table>
                    <thead>
                        <tr>
                            <th><abbr title="Assignee"></abbr></th>
                            <th><abbr title="Time"></abbr></th>
                        </tr>
                    </thead>

                    <tfoot>
                        <tr>
                            <Button
                                    fullwidth
                                    className={Style.button}
                                    color="white"
                                    onClick={this.open}
                                >
                                    <span>Add Log</span>
                            </Button>
                                <Modal
                                    show={
                                        this.state.show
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
                                                    <Heading>Add a log</Heading>
                                                </Columns.Column>
                                                <Columns.Column narrow>
                                                    <Button color="danger" size="small" onClick={this.close}>
                                                        <Icon>
                                                            <Iconify icon={close} height="100%" width="100%" />
                                                        </Icon>
                                                    </Button>
                                                </Columns.Column>
                                            </Columns>
                                            <Form.Field>
                                                <Form.Label>Name</Form.Label>
                                                    <Form.Control>
                                                        <Form.Textarea
                                                            name="Name"
                                                            placeholder="Enter name"
                                                            // value={this.state.task ? this.state.task.description : ""}
                                                            // onChange={(e) => this._set(e)}
                                                            
                                                            //{...this.state.timelog.push(value)}
                                                        />
                                                    </Form.Control>
                                            </Form.Field>
                                            <Form.Field>
                                                <Form.Label>Time Taken</Form.Label>
                                                    <Form.Control>
                                                        <Form.Textarea
                                                            name="Time Taken"
                                                            placeholder="Enter time taken for the task"
                                                            // value={this.state.task ? this.state.task.description : ""}
                                                            // onChange={(e) => this._set(e)}
                                                            type="number"
                                                        />
                                                    </Form.Control>
                                            </Form.Field>
                                        </Section>
                                    </Modal.Content>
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
                                </Modal>
                            <Button
								fullwidth
								className={Style.button}
								color="white"
							>
								<span>View Graph</span>
							</Button>
                        </tr>

                    </tfoot>
                </Table>
            </>
		);
	}
}