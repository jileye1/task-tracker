import React from "react";

import { Heading, Section, Columns } from "react-bulma-components";

import { v4 as uuidv4 } from "uuid";
import * as psl from "psl";

// import libs
import API from "../../api";
import { getActive } from "../../projects";

// import layout and style
import Page from "../layout/page";
import Style from "../style/projects.module.sass";

// components
import Project from "../projects/projectInfo";
import Create from "../projects/createButton";
import ProjectCreator from "../projects/createModal";
import ProjectNotification from "../projects/notification";

export default class Projects extends React.Component {
	state = {
		projects: [],
		active: "",
		showCreate: false,
		showNotify: false,
		notifyAction: "add",
		notifyStatus: "unauthorised",
	};

	componentDidMount() {
		// get projects from storage
		const storedProjects = JSON.parse(localStorage.getItem("projects"));

		// set active project
		const active = getActive();

		this.setState({
			active: active ? active.id : "",
		});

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

		API.createProject(project).then((status) => {
			if (status === "success") {
				this.setState({
					projects: this.state.projects.concat(project),
				});
			}

			this.showNotification(status, "create");
		});

		return;
	}

	setActiveProject(projectToSetActive) {
		this.setState(
			{
				active: projectToSetActive.id,
			},
			() => {
				// get localStorage
				const prefs = JSON.parse(localStorage.getItem("user.prefs"));
				const newPrefs = {
					...prefs,
					project: projectToSetActive.id,
				};
				localStorage.setItem("user.prefs", JSON.stringify(newPrefs));
			}
		);
	}

	showNotification(status, action) {
		this.setState({
			showNotify: true,
			notifyAction: action,
			notifyStatus: status,
		});

		const timer = setInterval(() => {
			this.setState({
				showNotify: false,
			});

			clearInterval(timer);
		}, 4000);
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
								<Columns.Column narrow key={project.id}>
									<Project
										project={project}
										setActive={this.setActiveProject.bind(this)}
										activeProject={this.state.active}
									/>
								</Columns.Column>
							))}
					</Columns>
				</Section>
				<ProjectCreator
					show={this.state.showCreate}
					hideModal={this.hideCreate.bind(this)}
					addProject={this.addProject.bind(this)}
				/>
				<ProjectNotification
					status={this.state.notifyStatus}
					action={this.state.notifyAction}
					show={this.state.showNotify}
				/>
			</Page>
		);
	}
}
