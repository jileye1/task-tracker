import React from "react";

import { Heading, Section, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import add from "@iconify/icons-ic/round-add";

// import libs
import API from "../../api";

// import layout and style
import Page from "../layout/page";
import Style from "../style/projects.module.sass";

// components
import Project from "../projects/projectInfo";

export default class Projects extends React.Component {
	state = {
		projects: [],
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

	render() {
		return (
			<Page>
				<Section>
					<Heading>Projects</Heading>
					<Button className={Style.newProject} size="medium" color="light">
						<Icon>
							<Iconify icon={add} className={Style.newIcon} />
						</Icon>
						<span>Create project</span>
					</Button>
					{this.state.projects &&
						this.state.projects.map((project) => (
							<Project project={project} key={project.id} />
						))}
				</Section>
			</Page>
		);
	}
}
