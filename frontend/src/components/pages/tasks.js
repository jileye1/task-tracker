import React from "react";

// required for updating board
import update from "react-addons-update";

import {
	Section,
	Heading,
	Columns,
	Button,
	Notification,
} from "react-bulma-components";

import Board from "../tasks/board";
import Archive from "../tasks/archive";

// import layout
import Page from "../layout/page";

// Dialog for editing task
import Editor from "../tasks/editor";

// import API
import { fetchTasks } from "../../api";

// import uuid
import { v4 as uuidv4 } from "uuid";

// import custom style
import Style from "../style/taskPage.module.sass";
import config from "../../config";

class Tasks extends React.Component {
	state = {
		tasks: [],
		showEditor: false,
		editorTask: null,
		editorNewTaskStatus: null,
	};

	componentDidMount() {
		// get localstorage tasks
		const storedTasks = JSON.parse(localStorage.getItem("tasks"));

		if (storedTasks && storedTasks.length > 0) {
			this.setState({
				tasks: storedTasks,
			});
		}

		// start task fetch
		this.fetchAllTasks();
	}

	/**
	 * Performs the fetch
	 */
	fetchAllTasks() {
		// project id from personal preferences
		const prefs = JSON.parse(localStorage.getItem("user.preferences"));
		const projectId = (prefs && prefs.project) || config.dummyProjectId;

		fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object") {
				this.setState({ tasks: tasks });
			}
		});
	}

	addTask(newTask) {
		// add task and project IDs
		const newTaskWithID = {
			...newTask,
			id: uuidv4(),
			projectId:
				localStorage.getItem("user.prefs.projectId") || config.dummyProjectId,
		};

		// update state
		this.setState({
			tasks: this.state.tasks.concat(newTaskWithID),
		});

		// TODO: make API call to add task in DB
	}

	editTask(editedTask) {
		const location = this.state.tasks.findIndex(
			(task) => task.id === editedTask.id
		);

		// update state
		this.setState(
			update(this.state, {
				tasks: {
					[location]: {
						$set: editedTask,
					},
				},
			})
		);

		// TODO: make API call to update the task in DB.
	}

	archiveTask(taskToArchive) {
		const location = this.state.tasks.findIndex(
			(task) => task.id === taskToArchive.id
		);

		// set task as archived
		const archivedTask = {
			...taskToArchive,
			status: "archived",
		};

		// update state
		this.setState(
			update(this.state, {
				tasks: {
					[location]: {
						$set: archivedTask,
					},
				},
			})
		);
	}

	hideEditor() {
		// clear editor's active task and hide
		this.setState({ showEditor: false, editorTask: null });
	}

	showEditor() {
		this.setState({ showEditor: true });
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
				editorTask: task,
				editorNewTaskStatus: null,
			},
			this.showEditor
		);
	}

	render() {
		return (
			<Page className={Style.page}>
				<Section className="body">
					<Columns breakpoint="mobile">
						<Columns.Column>
							<Heading>Tasks</Heading>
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
							/>
						</Columns.Column>
					</Columns>
					<Board
						tasks={this.state.tasks || []}
						addTask={this.addTaskButton.bind(this)}
						editTask={this.editTaskButton.bind(this)}
						archiveTask={this.archiveTask.bind(this)}
					/>
					<Editor
						show={this.state.showEditor}
						task={this.state.editorTask}
						newTaskStatus={this.state.editorNewTaskStatus}
						addTask={this.addTask.bind(this)}
						editTask={this.editTask.bind(this)}
						hideEditor={this.hideEditor.bind(this)}
					/>
				</Section>
			</Page>
		);
	}
}

export default Tasks;
