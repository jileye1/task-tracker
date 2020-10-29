import React from "react";

import { Section, Heading, Tile } from "react-bulma-components";

// layout
import Page from "../layout/page";

// libs
import API from "../../api";
import { getActive } from "../../lib/projects/active";
import { getTasksFromStorage } from "../../lib/tasks/get";

// components
import Project from "../dashboard/project";
import Tasks from "../dashboard/tasks";
import TaskStatus from "../dashboard/taskStatus";

import Style from "./style/dashboard.module.sass";

export default class Dashboard extends React.Component {
	state = {
		tasks: [],
	};

	componentDidMount() {
		// get tasks
		this.getProjectTasks();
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
								<Tasks tasks={this.state.tasks} />
							</Tile>
						</Tile>
						<Tile kind="parent">
							<Tile kind="child">
								<TaskStatus tasks={this.state.tasks} />
							</Tile>
						</Tile>
					</Tile>
				</Section>
			</Page>
		);
	}
}
