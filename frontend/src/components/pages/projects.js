import React from "react";

import { Heading, Section, Columns } from "react-bulma-components";

import { v4 as uuidv4 } from "uuid";
import * as psl from "psl";

// import libs
import API from "../../api";

// import layout and style
import Page from "../layout/page";
import Style from "../style/projects.module.sass";

// components
import Project from "../projects/projectInfo";
import Create from "../projects/createButton";
import ProjectCreator from "../projects/createModal";
import { msal } from "../../api/lib";

export default class Projects extends React.Component {
	state = {
		projects: [],
		showCreate: false,
	};

	componentDidMount() {
		// get projects from storage
		const storedProjects = JSON.parse(localStorage.getItem("projects"));

		if (storedProjects) {
			this.setState({
				projects: storedProjects,
			});
		} else {
			this.setState({ projects: null });
		}

		// get projects from API
		API.fetchProjects().then((projects) =>
			this.setState({
				projects: projects ? projects : this.state.projects,
			})
		);
	}

	showCreate() {
		this.setState({ showCreate: true });
	}

	hideCreate() {
		this.setState({ showCreate: false });
	}

	addProject(projectToCreate) {
		// give project an ID
		const id = uuidv4();

		// get account details
		const user = {
			id: this.props.msal.getAccount().idToken.sub,
			email: this.props.msal.getAccount().idToken.emails[0],
		};

		// get project domain from user email
		const domain = psl.parse(user.email.split("@")[1]).domain;

		// set initial membership
		const members = [
			{
				id: user.id,
				role: "student",
				admin: true,
			},
		];

		// create project
		const project = {
			id: id,
			title: projectToCreate.title,
			domain: domain,
			members: members,
		};

		console.log(project);

		// add to state
		this.setState({
			projects: this.state.projects.concat(project),
		});

		return;
	}

	render() {
		return (
			<Page>
				<Section>
					<Heading>Projects</Heading>
					<Create trigger={this.showCreate.bind(this)} />
					<Columns multiline>
						{this.state.projects &&
							this.state.projects.map((project) => (
								<Columns.Column narrow>
									<Project project={project} key={project.id} />
								</Columns.Column>
							))}
					</Columns>
				</Section>
				<ProjectCreator
					show={this.state.showCreate}
					hideModal={this.hideCreate.bind(this)}
					addProject={this.addProject.bind(this)}
				/>
			</Page>
		);
	}
}
