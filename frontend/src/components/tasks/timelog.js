import React from "react";

import { Card, Content, Button, Section, Modal, Columns, Heading, Icon, Form } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import close from "@iconify/icons-ic/round-close";

import TimelogTable from "../tasks/timelogTable"
import Style from "../style/taskdescription.module.sass";


export default class TimeLog extends React.Component {

	timelog = new Array("hello");

	state = {
		show: false,
	};

	open = () => this.setState({ show: true });
	close = () => this.setState({ show: false });

	addItem(array, item){
		array.push(item)
	}

	removeItem(array, item){
		array.pop(item)
	}

	displayTimlog(array){
		return array
	}

	render() {
		return (

			<>
				<Card>
					<Card.Header>
						<Card.Header.Title>Time Log</Card.Header.Title>
					</Card.Header>
					<Card.Content>
						<Section>
							{/* <p>User time spent on tasks (placeholder)</p> */}
							{/* <TimelogTable>
							</TimelogTable> */}
						</Section>
					</Card.Content>
					<Card.Footer>
						<Card.Footer.Item>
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
												{/* {this.props.tasks &&
													this.props.tasks.map((task) => (
														<Task
															timelog={task.timelog}
															assignee={task.assignee}
														></Task>
													))} */}
											<Form.Field>
												<Form.Label>Name</Form.Label>
													<Form.Control>
														<Form.Textarea
															name="Name"
															placeholder="Enter name"
															value={this.state.task ? this.state.task.description : ""}
															onChange={(e) => this._set(e)}
														/>
													</Form.Control>
											</Form.Field>
											<Form.Field>
												<Form.Label>Time Taken</Form.Label>
													<Form.Control>
														<Form.Textarea
															name="Time Taken"
															placeholder="Enter time taken for the task"
															value={this.state.task ? this.state.task.description : ""}
															onChange={(e) => this._set(e)}
															type="number"
														/>
													</Form.Control>
											</Form.Field>
										</Section>
									</Modal.Content>
								</Modal>
						</Card.Footer.Item>
						<Card.Footer.Item>
						<Button
								fullwidth
								className={Style.button}
								color="white"
							>
								<span>View Graph</span>
							</Button>
						</Card.Footer.Item>
					</Card.Footer>
				</Card>
			</>

		);
	}
}
