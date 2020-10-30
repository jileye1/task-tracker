import React from "react";

import {
	Section,
	Heading,
	Dropdown,
	Form,
	Icon,
	Button,
	Level,
} from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import edit from "@iconify/icons-ic/round-edit";
import del from "@iconify/icons-ic/round-delete";
import addMember from "@iconify/icons-ic/round-person-add";
import leave from "@iconify/icons-ic/round-log-out";

import Style from "./style/settings.module.sass";
import { getActive, getById } from "../../lib/projects";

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
		members: [],
		showEditor: false,
		showConfirm: false,
		showAdd: false,
		showNotify: false,
		notifyAction: "update",
		notifyStatus: "unauthorised",
		addStatus: false,
		newMemberEmail: "",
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
			const referredProject = getById(referred);
			this.setState(
				{ activeId: referred, active: referredProject, members: [] },
				() => {
					sessionStorage.removeItem("settings.project");
					this.getMembers();
				}
			);
		} else {
			this.getMembers();
		}
	}

	getMembers() {
		// get user from localStorage
		const peopleStore = JSON.parse(localStorage.getItem("people"));

		// get current user
		const currentUser = JSON.parse(localStorage.getItem("user.info"));

		if (this.state.active.members)
			this.state.active.members.forEach((person) => {
				if (currentUser && person.id === currentUser.Id) {
					this._addPerson({
						...currentUser,
						admin: person.admin,
						role: person.role,
					});
				} else {
					if (peopleStore && peopleStore.length > 0) {
						const stored = peopleStore.find(
							(inStore) => inStore.id === person.id
						);

						if (stored) {
							this._addPerson({
								...stored,
								admin: person.admin,
								role: person.role,
							});
						} else {
							API.getUser(person.id).then((data) => {
								if (data)
									this._addPerson({
										...data,
										admin: person.admin,
										role: person.role,
									});
							});
						}
					} else {
						API.getUser(person.id).then((data) => {
							if (data)
								this._addPerson({
									...data,
									admin: person.admin,
									role: person.role,
								});
						});
					}
				}
			});
	}

	_addPerson(newMember) {
		const members = this.state.members;

		const index = members.findIndex((member) => member.id === newMember.id);

		if (index > -1) {
			members[index] = newMember;
		} else {
			members.push(newMember);
		}

		this.setState({ members: members });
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
		this.setState({ showAdd: true, newMemberEmail: "" });
	}

	hideAdd() {
		this.setState({ showAdd: false, newMemberEmail: "" });
	}

	onProjectChange(event) {
		const value = event.target.value;

		this.setState(
			{
				activeId: value,
				active: getById(value),
				members: [],
			},
			this.getMembers
		);
	}

	updateProject(projectToUpdate) {
		API.updateProject(
			projectToUpdate,
			this.props.accessToken,
			this.props.refreshTrigger
		).then((status) => {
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

					this.setState(
						{
							projects: newProjects,
							activeId: projectToUpdate.id,
							active: projectToUpdate,
							members: [],
						},
						this.getMembers
					);
				}
			}

			this.showNotification(status, "update");
		});
	}

	deleteProject() {
		const projectToDelete = this.state.active;

		API.deleteProject(
			projectToDelete,
			this.props.accessToken,
			this.props.refreshTrigger
		).then((status) => {
			if (status === "success") {
				// remove project from state
				const newProjects = this.state.projects.filter(
					(project) => project.id !== projectToDelete.id
				);

				if (newProjects.length <= 0) {
					this.props.projectDeleted();
				} else {
					this.setState(
						{
							projects: newProjects,
							activeId: getActive().id,
							active: getActive(),
							members: [],
						},
						this.getMembers
					);
				}
			}

			this.showNotification(status, "delete");
		});

		this.setState({
			showConfirm: false,
		});
	}

	addMember(email) {
		API.getUserByEmail(
			email,
			this.props.accessToken,
			this.props.refreshTrigger
		).then((user) => {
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

								this.setState(
									{
										projects: newProjects,
										active: newProject,
										addStatus: false,
										showAdd: false,
										members: [],
										newMemberEmail: "",
									},
									this.getMembers
								);
							}
						} else {
							this.setState({
								addStatus: status,
							});
						}

						this.showNotification(status, "update");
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

	/**
	 * Switches between student and staff.
	 * @param {Object} member project member object
	 */
	switchRole(member) {
		// get project members
		const active = this.state.active;
		const members = active.members;

		// edit this member
		const isStudent = member.role === "student";
		const newMember = {
			id: member.id,
			// flip roles
			role: isStudent ? "staff" : "student",
			// if making staff: make admin
			admin: isStudent ? true : member.admin,
		};

		const index = members.findIndex(
			(otherMember) => otherMember.id === member.id
		);

		members[index] = newMember;

		// new project object
		const newProject = {
			...active,
			members: members,
		};

		// post update
		this.updateProject(newProject);
	}

	/**
	 * Make this member an admin.
	 */
	makeAdmin(member) {
		// get project members
		const active = this.state.active;
		const members = active.members;

		// edit this member
		const newMember = {
			id: member.id,
			role: member.role,
			admin: true,
		};

		const index = members.findIndex(
			(otherMember) => otherMember.id === member.id
		);

		members[index] = newMember;

		// new project object
		const newProject = {
			...active,
			members: members,
		};

		// post update
		this.updateProject(newProject);
	}

	/**
	 * Demote this member from admin status: do nothing if they're the only admin
	 */
	removeAdmin(member) {
		// get project members
		const active = this.state.active;
		const members = active.members;

		// count admins
		const admins = members.reduce(
			(acc, member) => (member.admin ? acc + 1 : acc),
			0
		);

		if (admins > 1) {
			// edit this member
			const newMember = {
				id: member.id,
				role: member.role,
				admin: false,
			};

			const index = members.findIndex(
				(otherMember) => otherMember.id === member.id
			);

			members[index] = newMember;

			// new project object
			const newProject = {
				...active,
				members: members,
			};

			// post update
			this.updateProject(newProject);
		} else {
			this.showNotification("lastAdmin");
		}
	}

	removeMember(member) {
		// get project members
		const active = this.state.active;
		const members = active.members;

		// check if admin
		if (member.admin) {
			// count admins
			const admins = members.reduce(
				(acc, member) => (member.admin ? acc + 1 : acc),
				0
			);

			if (admins <= 1) {
				this.showNotification("lastAdmin");
				return;
			}
		}

		// remove this member
		const newMembers = members.filter(
			(otherMember) => otherMember.id !== member.id
		);

		// new project object
		const newProject = {
			...active,
			members: newMembers,
		};

		// post update
		this.updateProject(newProject);
	}

	leaveProject() {
		const lastAdmin = this.getAdminCount() <= 1;

		const thisMember =
			this.state.active.members &&
			this.state.active.members.find(
				(member) => this.props.currentAccount.accountIdentifier === member.id
			);

		if (!lastAdmin || !thisMember.admin)
			API.leaveProject(
				this.state.active,
				this.props.accessToken,
				this.props.refreshTrigger
			).then((status) => {
				if (status === "success") {
					// remove project from state
					const newProjects = this.state.projects.filter(
						(project) => project.id !== this.state.active.id
					);

					if (newProjects.length <= 0) {
						this.props.projectDeleted();
					} else {
						this.setState(
							{
								projects: newProjects,
								activeId: getActive().id,
								active: getActive(),
								members: [],
							},
							this.getMembers
						);
					}
				}

				this.showNotification(status, "leave");
			});
		else this.showNotification("lastAdminLeave");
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

	getAdminCount() {
		if (this.state.active && this.state.active.members) {
			return this.state.active.members.reduce(
				(acc, member) => (member.admin ? acc + 1 : acc),
				0
			);
		} else return 0;
	}

	render() {
		const thisMember =
			this.state.active.members &&
			this.state.active.members.find(
				(member) => this.props.currentAccount.accountIdentifier === member.id
			);
		const isAdmin = thisMember ? thisMember.admin : false;
		const isLastAdmin = this.getAdminCount() <= 1;

		return (
			<Section id="project">
				<Heading size={4}>Project</Heading>
				<Heading size={5}>Current Project</Heading>

				<Form.Field className="has-addons">
					<Form.Control>
						<Form.Select
							name="active"
							value={this.state.activeId}
							onChange={this.onProjectChange.bind(this)}
						>
							{this.state.projects.map((project) => (
								<option key={project.id} value={project.id}>
									{project.title || "Untitled Project"}
								</option>
							))}
						</Form.Select>
					</Form.Control>
					{isAdmin && (
						<>
							<Form.Control>
								<Button color="info" onClick={this.showEditor.bind(this)}>
									<Icon>
										<Iconify icon={edit} width="100%" height="100%" />
									</Icon>
									<span>Edit title</span>
								</Button>
							</Form.Control>
							<Form.Control>
								<Button color="danger" onClick={this.showConfirm.bind(this)}>
									<Icon>
										<Iconify icon={del} width="100%" height="100%" />
									</Icon>
									<span>Delete</span>
								</Button>
							</Form.Control>
						</>
					)}
				</Form.Field>

				<Heading size={5}>Members</Heading>

				<Members
					people={this.state.members}
					remove={this.removeMember.bind(this)}
					promote={this.makeAdmin.bind(this)}
					demote={this.removeAdmin.bind(this)}
					changeRole={this.switchRole.bind(this)}
					currentAccount={this.props.currentAccount}
				/>

				<Button.Group>
					{isAdmin && (
						<Button color="success" onClick={this.showAdd.bind(this)}>
							<Icon>
								<Iconify icon={addMember} width="100%" height="100%" />
							</Icon>
							<span>Add member</span>
						</Button>
					)}

					{(!isAdmin || (isAdmin && !isLastAdmin)) && (
						<Button color="danger" onClick={this.leaveProject.bind(this)}>
							<Icon>
								<Iconify icon={leave} width="100%" height="100%" />
							</Icon>
							<span>Leave project</span>
						</Button>
					)}
				</Button.Group>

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
					email={this.state.newMemberEmail}
				/>
			</Section>
		);
	}
}
