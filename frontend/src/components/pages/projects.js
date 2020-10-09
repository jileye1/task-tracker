import React from "react";

import { Heading, Section } from "react-bulma-components";

import API from "../../api";

// import layout
import Page from "../layout/page";

export default class Projects extends React.Component {
	state = {
		projects: [],
	};

	componentDidMount() {
		// get projects from storage
		const storedProjects = JSON.parse(localStorage.getItem("projects"));

		if (typeof storedProjects === "object") {
			this.setState({
				projects: storedProjects,
			});
		} else {
			this.setState({ projects: null });
		}

		// get projects from API
		API.fetchProjects().then((projects) =>
			this.setState({
				projects: typeof projects === "object" ? projects : null,
			})
		);
	}

	render() {
		return (
			<Page>
				<Section>
					<Heading>Projects</Heading>
					{this.state.projects &&
						this.state.projects.map((project) => <p>{project.id}</p>)}
				</Section>
			</Page>
		);
	}
}
