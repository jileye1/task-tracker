import React from "react";

import { Section, Heading, Dropdown } from "react-bulma-components";

import Style from "./style/settings.module.sass";

export default class ProjectSettings extends React.Component {
	state = {
		active: "",
	};

	componentDidMount() {
		// get pre-emptive session storage project
		const referred = sessionStorage.getItem("settings.project");

		if (referred) {
			this.setState(
				{ selectedProject: referred },
				sessionStorage.removeItem("settings.project")
			);
		}
	}

	onProjectChange(selectedProject) {
		this.setState({ selectedProject });
	}

	render() {
		const projects = JSON.parse(localStorage.getItem("projects"));

		return (
			<Section id="project">
				<Heading size={4}>Project</Heading>
				<Dropdown
					className={Style.dropdown}
					value={this.state.selectedProject}
					onChange={this.onProjectChange.bind(this)}
				>
					{projects.map((project) => (
						<Dropdown.Item renderAs="a" value={project.id} key={project.id}>
							{project.title || "Untitled Project"}
						</Dropdown.Item>
					))}
				</Dropdown>
			</Section>
		);
	}
}
