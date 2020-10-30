import React from "react";
import { Link } from "@reach/router";

import { Section, Heading, Tile, Box, Button } from "react-bulma-components";

// layout
import Page from "../layout/page";

// libs
import API from "../../api";
import { getActive } from "../../lib/projects/active";
import { getTasksFromStorage } from "../../lib/tasks/get";

// components
import Project from "../dashboard/project";
import Tasks from "../dashboard/tasks";

import Style from "./style/dashboard.module.sass";
import Graphs from "../dashboard/graphs";

export default class Dashboard extends React.Component {
	state = {
		tasks: [],
		projects: [],
	};

	componentDidMount() {
		// get tasks
		this.getProjectTasks();

		// get projects
		this.getProjects();
	}

	getProjects() {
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

	getProjectTasks() {
		const activeProj = getActive();
		const projectId = activeProj.id;

		const stored = getTasksFromStorage(projectId);

		if (stored) {
			this.setState({ tasks: stored });
		}

		API.fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object" && tasks.length >= 0) {
				this.setState({ tasks: tasks });
			}
		});
	}

	render() {
		const currentId = this.props.msal.getAccount().accountIdentifier;
		const isStaff = this.state.projects
			? this.state.projects.reduce((acc, project) => {
					const thisMember = project.members.find(
						(member) => member.id === currentId
					);

					return acc || thisMember.role === "staff";
			  }, false)
			: false;

		return (
			<Page>
				<Section>
					<Heading>Dashboard</Heading>
					<Tile kind="ancestor" className={Style.dash}>
						<Tile kind="parent" vertical>
							<Tile kind="child">
								<Project project={getActive()} />
							</Tile>
							<Tile kind="child">
								<Graphs />
							</Tile>
							{isStaff && (
								<Tile kind="child" notification color="light">
									<Heading size={4}>Flags</Heading>
									<Heading size={5} subtitle>
										Only visible to staff
									</Heading>
									<p>
										A summary or link to the flag management interface will be
										added here.
									</p>
								</Tile>
							)}
						</Tile>
						<Tile kind="parent">
							<Tile kind="child">
								<Tasks tasks={this.state.tasks} />
							</Tile>
						</Tile>
					</Tile>
				</Section>
			</Page>
		);
	}
}
