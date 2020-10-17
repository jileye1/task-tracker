import React from "react";

import { Section, Heading, Content } from "react-bulma-components";

// import libs
import API from "../../api";
import { makeProject } from "../../projects";

import Page from "../layout/page";
import Style from "./style/onboard.module.sass";

import Create from "./createButton";
import ProjectCreator from "./createModal";

export default class Onboarding extends React.Component {
	state = {
		showCreate: false,
	};

	showCreate() {
		this.setState({ showCreate: true });
	}

	hideCreate() {
		this.setState({ showCreate: false });
	}

	addProject(projectToCreate) {
		// create project
		const project = makeProject(projectToCreate, this.props.msal);

		console.log(project);

		API.createProject(project).then((status) => {
			if (status === "success") {
				this.props.projectTrigger();
			}
		});

		return;
	}

	render() {
		return (
			<Page sidebarEmpty={true}>
				<Section>
					<Heading>Welcome</Heading>
					<Heading size={5}>
						Get started by making or joining a project.
					</Heading>
					<Content>
						<p>
							You can click the button below to create a project or you can ask
							someone to add you to theirs.
						</p>
						<p>
							If you're joining a project, please refresh after the project's
							admin adds you so that the app can detect the changes.
						</p>
					</Content>
					<div className={Style.button}>
						<Create trigger={this.showCreate.bind(this)} />
					</div>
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
