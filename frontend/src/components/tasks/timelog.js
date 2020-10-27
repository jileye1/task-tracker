import React from "react";

import { Card, Content, Button, Section, Modal, Columns } from "react-bulma-components";

import TimelogTable from "../tasks/timelogTable"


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
								// className={Style.button}
								// color="white"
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
										<Section>
											<Columns>
												{/* <Columns.Column>
													<Heading>More Info...</Heading>
												</Columns.Column> */}
												<Columns.Column narrow>
													<Button color="danger" size="small" onClick={this.close}>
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
										</Section>
									</Modal.Content>
								</Modal>
						</Card.Footer.Item>
						<Card.Footer.Item>
						<Button
								fullwidth
								// className={Style.button}
								// color="white"
								// onClick={this.open}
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
