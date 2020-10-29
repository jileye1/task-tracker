import React from "react";

import { Container, Hero, Heading } from "react-bulma-components";

// layout
import Page from "../layout/page";

// import API
import API from "../../api";
import { getActive } from "../../projects";

export default class Graphs extends React.Component {
	state = {
		tasks: [],
		complete: 0,
		incomplete: 0
	};

	getProjectTasks() {
		const activeProj = getActive();
		const projectId = activeProj.id;
	
		API.fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object" && tasks.length >= 0) {
				this.setState({ tasks: tasks });
			} 
		});
	}

	getTaskStatus ( tasks ) {
		const completTasks = tasks.filter((task) => task.status === "complete").length
		this.setState({ complete: completTasks });
	}
	
	render () {
		return (		
		<Page>
			<Hero color="info">
				<Hero.Body>
					<Container>
						<Heading>Not implemented</Heading>
						<Heading subtitle size={5}>
						The graphs page will be here when work on it begins.
						</Heading>
					</Container>
				</Hero.Body>
			</Hero>
		</Page>
		)
	};
}
