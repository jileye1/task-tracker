import React from "react";
import { Link } from "@reach/router";
import { dummyProjectId } from "../../config";

import { Box, Button, Heading, Icon, Level } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import active from "@iconify/icons-ic/round-check";
import settings from "@iconify/icons-ic/round-settings";
import arrow from "@iconify/icons-ic/round-arrow-forward";

import API from "../../api";
import { getActive } from "../../projects";

import Style from "./style/project.module.sass";

import Avatars from "../people/avatars";
import Summary from "./taskSummary";

function isActive(projectId) {
	const active = getActive();
	const activeId = active ? active.id : dummyProjectId;

	if (projectId === activeId) return true;
	else return false;
}

const people = [
	{ id: 1, email: "mcro0014@student.monash.edu" },
	{ id: 2, email: "jiley1@student.monash.edu" },
];

export default class Project extends React.Component {
	state = {
		tasks: [],
	};

	componentDidMount() {
		const stored = JSON.parse(
			localStorage.getItem(`${this.props.project.id}.tasks`)
		);

		if (stored && stored.length > 0) {
			this.setState({ tasks: stored });
		}

		// call API
		API.fetchTasks(this.props.project.id).then((tasks) => {
			if (tasks && tasks !== "blocked") {
				this.setState({ tasks: tasks });
			}
		});
	}

	render() {
		return (
			<Box className={Style.project}>
				<Level>
					<Level.Side align="left">
						<Level.Item>
							<Heading size={4}>
								{this.props.project.title
									? this.props.project.title
									: "Untitled Project"}
							</Heading>
						</Level.Item>
					</Level.Side>
					<Level.Side className={Style.right} align="right">
						<Level.Item>
							{this.props.project.id === this.props.activeProject ? (
								<Button color="info">
									<Icon size="small">
										<Iconify icon={active} width="100%" height="100%" />
									</Icon>
									<span>Active</span>
								</Button>
							) : (
								<Button
									color="light"
									onClick={() => this.props.setActive(this.props.project)}
								>
									Set as active
								</Button>
							)}
						</Level.Item>
					</Level.Side>
				</Level>
				<Avatars people={people} />
				<Summary tasks={this.state.tasks} />
				<Button
					color="light"
					fullwidth
					style={{ justifyContent: "left" }}
					renderAs={Link}
					to="/settings"
					onClick={() => {
						sessionStorage.setItem("settings.project", this.props.project.id);
					}}
				>
					<Icon>
						<Iconify icon={settings} width="100%" height="100%" />
					</Icon>
					<span className={Style.label}>Settings</span>
					<Icon className={Style.arrow}>
						<Iconify icon={arrow} width="100%" height="100%" />
					</Icon>
				</Button>
			</Box>
		);
	}
}
