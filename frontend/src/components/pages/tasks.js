import React from "react";

// required for updating board
import update from "react-addons-update";

import { Section, Heading, Columns } from "react-bulma-components";

import Board from "../tasks/board";
import Archive from "../tasks/archive";

// import layout
import Page from "../layout/page";

import Editor from "../tasks/editor";
import TaskView from "../tasks/taskView";
import MoveModal from "../tasks/move";

// notification for adding/editing
import TaskNotification from "../tasks/notification";

// import API
import API from "../../api";
import { getActive } from "../../lib/projects";

// import uuid
import { v4 as uuidv4 } from "uuid";

// import custom style
import Style from "../style/taskPage.module.sass";
import config from "../../config";

class Tasks extends React.Component {
	state = {
		tasks: [],
		showEditor: false,
		showTaskView: false,
		showMove: false,
		showNotify: false,
		activeTask: null,
		editorNewTaskStatus: null,
		members: [],
		notifyStatus: "unauthorised",
		notifyAction: "add",
	};

	componentDidMount() {
		let activeProj;

		// get initial project to combat race conditions
		const initial = this.props.initialProject;

		if (initial) {
			activeProj = initial;
		} else {
			// get localstorage tasks
			activeProj = getActive();
		}

		if (activeProj) {
			const projectId = activeProj.id;

			const storedTasks = JSON.parse(
				localStorage.getItem(`${projectId}.tasks`)
			);

			if (storedTasks && storedTasks.length > 0) {
				this.setState({
					tasks: storedTasks,
				});
			}

			// We try to get the active project to access its members for task assignment.
			if (activeProj.members && activeProj.members.length > 0) {
				// Access user info for each member to get their name and email as well.
				let usersInProject = [];
				for (let i = 0; i < activeProj.members.length; i++) {
					API.getUser(activeProj.members[i].id).then((user) => {
						usersInProject.push({
							id: activeProj.members[i].id,
							role: activeProj.members[i].role,
							admin: activeProj.members[i].admin,
							name: user.name,
							email: user.email,
						});
					});
				}
				this.setState({
					members: usersInProject,
				});
			}

			// start task fetch
			this.fetchAllTasks();
		}
	}

	/**
	 * Performs the fetch
	 */
	fetchAllTasks() {
		const projectId = getActive().id;

		API.fetchTasks(projectId, this.props.accessToken).then((tasks) => {
			if (typeof tasks === "object" && tasks.length >= 0) {
				this.setState({ tasks: tasks });
			} else if (tasks === "deleted") {
				// clear tasks
				this.setState({ tasks: [] });

				// set new active project if possible
				getActive();
				console.log("deleted project");

				// request redirect to onboarding
				this.props.projectDeleted();
			}
		});
	}

	addTask(newTask) {
		// add task and project IDs
		const prefs = JSON.parse(localStorage.getItem("user.prefs"));
		const projectId = prefs ? prefs.project : config.dummyProjectId;

		const newTaskWithID = {
			...newTask,
			id: uuidv4(),
			projectId: projectId,
		};

		// TODO: make API call to add task in DB
		API.addTask(newTaskWithID, this.props.accessToken).then((status) => {
			if (status === "success")
				this.setState({
					tasks: this.state.tasks.concat(newTaskWithID),
				});

			this.showNotification(status, "add");
		});
	}

	async editTask(editedTask) {
		const location = this.state.tasks.findIndex(
			(task) => task.id === editedTask.id
		);

		// api call
		return API.updateTask(editedTask, this.props.accessToken).then((status) => {
			if (status === "success") {
				this.setState(
					update(this.state, {
						tasks: {
							[location]: {
								$set: editedTask,
							},
						},
					})
				);
				return "success";
			}

			this.showNotification(status, "edit");
			return "failed";
		});
	}

	/**
	 * Edits a task with an updated timelog. Calls editTask and then modifies
	 * activeTask to update the task viewer.
	 *
	 * @param {Object} taskToEdit target to modify
	 */
	editLog(taskToEdit) {
		// call editTask
		this.editTask(taskToEdit).then((status) => {
			if (status === "success") {
				this.setState({ activeTask: taskToEdit });
			}
		});
	}

	archiveTask(taskToArchive) {
		this.moveTask(taskToArchive, "archived");
	}

	moveTask(taskToMove, destination) {
		const location = this.state.tasks.findIndex(
			(task) => task.id === taskToMove.id
		);

		// set task's new status
		const movedTask = {
			...taskToMove,
			status: destination,
		};

		// api call
		API.updateTask(movedTask, this.props.accessToken).then((status) => {
			if (status === "success")
				this.setState(
					update(this.state, {
						tasks: {
							[location]: {
								$set: movedTask,
							},
						},
					})
				);

			this.showNotification(status, "move");
		});
	}

	deleteTask(taskToDelete) {
		const without = this.state.tasks.filter(
			(task) => task.id !== taskToDelete.id
		);

		API.removeTask(taskToDelete, this.props.accessToken).then((status) => {
			if (status === "success")
				this.setState({
					tasks: without,
				});

			this.showNotification(status, "delete");
		});
	}

	hideEditor() {
		// clear editor's active task and hide
		this.setState({ showEditor: false, activeTask: null });
	}

	showEditor() {
		this.setState({ showEditor: true });
	}

	hideTaskView() {
		this.setState({ showTaskView: false, activeTask: null });
	}

	showTaskView() {
		this.setState({ showTaskView: true });
	}

	showMove() {
		this.setState({ showMove: true });
	}

	hideMove() {
		this.setState({ showMove: false, activeTask: null });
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

	addTaskButton(category) {
		this.setState(
			{
				editorNewTaskStatus: category,
			},
			this.showEditor
		);
	}

	editTaskButton(task) {
		// update task state
		this.setState(
			{
				activeTask: task,
				editorNewTaskStatus: null,
			},
			this.showEditor
		);
	}

	viewTaskButton(task) {
		this.setState(
			{
				activeTask: task,
			},
			this.showTaskView
		);
	}

	moveTaskButton(task) {
		this.setState(
			{
				activeTask: task,
			},
			this.showMove
		);
	}

	render() {
		return (
			<Page className={Style.page}>
				<Section className="body">
					<Columns breakpoint="mobile" className={Style.header}>
						<Columns.Column>
							<Heading className={Style.title}>Tasks</Heading>
						</Columns.Column>
						<Columns.Column narrow>
							<Archive
								tasks={
									(this.state.tasks &&
										this.state.tasks.filter(
											(task) => task.status === "archived"
										)) ||
									[]
								}
								moveTask={this.moveTaskButton.bind(this)}
								deleteTask={this.deleteTask.bind(this)}
								viewTask={this.viewTaskButton.bind(this)}
							/>
						</Columns.Column>
					</Columns>
					<Board
						tasks={this.state.tasks || []}
						addTask={this.addTaskButton.bind(this)}
						editTask={this.editTaskButton.bind(this)}
						archiveTask={this.archiveTask.bind(this)}
						moveTask={this.moveTaskButton.bind(this)}
						viewTask={this.viewTaskButton.bind(this)}
					/>
					<Editor
						show={this.state.showEditor}
						task={this.state.activeTask}
						newTaskStatus={this.state.editorNewTaskStatus}
						members={this.state.members}
						addTask={this.addTask.bind(this)}
						editTask={this.editTask.bind(this)}
						hideEditor={this.hideEditor.bind(this)}
					/>
					<TaskView
						show={this.state.showTaskView}
						task={this.state.activeTask}
						editLog={this.editLog.bind(this)}
						members={this.state.members}
						hideView={this.hideTaskView.bind(this)}
						account={this.props.msal.getAccount()}
					/>
					<MoveModal
						show={this.state.showMove}
						task={this.state.activeTask}
						hide={this.hideMove.bind(this)}
						move={this.moveTask.bind(this)}
					/>
					<TaskNotification
						status={this.state.notifyStatus}
						action={this.state.notifyAction}
						show={this.state.showNotify}
					/>
				</Section>
			</Page>
		);
	}
}

export default Tasks;
