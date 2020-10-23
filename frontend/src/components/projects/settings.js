import React from "react";

import {
	Section,
	Heading,
	Dropdown,
	Icon,
	Button,
	Level,
} from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import edit from "@iconify/icons-ic/round-edit";
import del from "@iconify/icons-ic/round-delete";
import addMember from "@iconify/icons-ic/round-person-add";

import Style from "./style/settings.module.sass";
import { getActive, getById } from "../../projects/index";

import API from "../../api";

import Editor from "./projectEditor";
import ProjectNotification from "./notification";
import ConfirmDelete from "./confirmDelete";
import Members from "./manageMembers";
import AddMember from "./addMember";

export default class ProjectSettings extends React.Component {
	state = {
		activeId: getActive().id,
		active: getActive(),
		projects: [],
		showEditor: false,
		showConfirm: false,
		showAdd: false,
		showNotify: false,
		notifyAction: "update",
		notifyStatus: "unauthorised",
		addStatus: false,
	};

	componentDidMount() {
		// get projects from storage
		const projects = JSON.parse(localStorage.getItem("projects"));

		this.setState({
			projects: projects ? projects : [],
		});

		// get pre-emptive session storage project
		const referred = sessionStorage.getItem("settings.project");

		if (referred) {
			this.setState(
				{ activeId: referred, active: getById(referred) },
				sessionStorage.removeItem("settings.project")
			);
		}
	}

	showEditor() {
		this.setState({ showEditor: true });
	}

	hideEditor() {
		this.setState({ showEditor: false });
	}

	showConfirm() {
		this.setState({ showConfirm: true });
	}

	hideConfirm() {
		this.setState({ showConfirm: false });
	}

	showAdd() {
		this.setState({ showAdd: true });
	}

	hideAdd() {
		this.setState({ showAdd: false });
	}

	onProjectChange(selectedProject) {
		this.setState({
			activeId: selectedProject,
			active: getById(selectedProject),
		});
	}

	updateProject(projectToUpdate) {
		API.updateProject(projectToUpdate).then((status) => {
			if (status === "success") {
				// replace project in state
				const index = this.state.projects.findIndex(
					(project) => project.id === projectToUpdate.id
				);

				if (index > -1) {
					const newProjects = this.state.projects
						.slice(0, index)
						.concat(projectToUpdate)
						.concat(this.state.projects.slice(index + 1));

					this.setState({
						projects: newProjects,
					});
				}
			}

			this.showNotification(status, "create");
		});
	}

	deleteProject() {
		const projectToDelete = this.state.active;

		API.deleteProject(projectToDelete).then((status) => {
			if (status === "success") {
				// remove project from state
				const newProjects = this.state.projects.filter(
					(project) => project.id !== projectToDelete.id
				);

				this.setState({
					projects: newProjects,
				});
			}

			this.showNotification(status, "delete");
		});

		this.setState({
			showConfirm: false,
		});
	}

	addMember(email) {
		API.getUserByEmail(email).then((user) => {
			// if a user object
			if (typeof user === "object" && user.id) {
				// add user to active project
				const active = this.state.active;

				// check if user is in the project
				const found = active.members.find((member) => member.id === user.id);

				if (found) {
					// report user exists
					this.setState({
						addStatus: "exists",
					});
				} else {
					// new user: add to project members
					const newMembers = active.members.concat({
						id: user.id,
						role: "student",
						admin: false,
					});

					// rebuild project
					const newProject = {
						...active,
						members: newMembers,
					};

					// post update
					API.updateProject(newProject).then((status) => {
						if (status === "success") {
							// replace project in state
							const index = this.state.projects.findIndex(
								(project) => project.id === newProject.id
							);

							if (index > -1) {
								const newProjects = this.state.projects
									.slice(0, index)
									.concat(newProject)
									.concat(this.state.projects.slice(index + 1));

								this.setState({
									projects: newProjects,
									addStatus: false,
									showAdd: false,
								});
							}
						} else {
							this.setState({
								addStatus: status,
							});
						}

						this.showNotification(status, "create");
					});
				}
			} else if (typeof user === "string") {
				// report the error message
				this.setState({
					addStatus: user,
				});
			}
		});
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
			<Section id="project">
				<Heading size={4}>Project</Heading>
				<Heading size={5}>Current Project</Heading>
				<Level>
					<Level.Side align="left">
						<Level.Item>
							<Dropdown
								className={Style.dropdown}
								value={this.state.activeId}
								onChange={this.onProjectChange.bind(this)}
							>
								{this.state.projects.map((project) => (
									<Dropdown.Item
										renderAs="a"
										value={project.id}
										key={project.id}
									>
										{project.title || "Untitled Project"}
									</Dropdown.Item>
								))}
							</Dropdown>
						</Level.Item>
						<Level.Item>
							<Button color="primary" onClick={this.showEditor.bind(this)}>
								<Icon>
									<Iconify icon={edit} width="100%" height="100%" />
								</Icon>
								<span>Edit title</span>
							</Button>
						</Level.Item>
						<Level.Item>
							<Button color="danger" onClick={this.showConfirm.bind(this)}>
								<Icon>
									<Iconify icon={del} width="100%" height="100%" />
								</Icon>
								<span>Delete</span>
							</Button>
						</Level.Item>
					</Level.Side>
				</Level>

				<Heading size={5}>Members</Heading>

				<Button color="light" onClick={this.showAdd.bind(this)}>
					<Icon>
						<Iconify icon={addMember} width="100%" height="100%" />
					</Icon>
					<span>Add member</span>
				</Button>

				<Members people={this.state.active.members} />

				<Editor
					show={this.state.showEditor}
					hideModal={this.hideEditor.bind(this)}
					updater={this.updateProject.bind(this)}
					edit={true}
					project={this.state.active}
				/>
				<ProjectNotification
					status={this.state.notifyStatus}
					action={this.state.notifyAction}
					show={this.state.showNotify}
				/>
				<ConfirmDelete
					show={this.state.showConfirm}
					hideModal={this.hideConfirm.bind(this)}
					confirm={this.deleteProject.bind(this)}
					project={this.state.active}
				/>
				<AddMember
					show={this.state.showAdd}
					hideModal={this.hideAdd.bind(this)}
					add={this.addMember.bind(this)}
					status={this.state.addStatus}
				/>
			</Section>
		);
	}
}
