import React from "react";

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
				...this.state,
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
		// get current task state
		const currentTasks = this.state.tasks;

		// add task and project IDs
		const newTaskWithID = {
			...newTask,
			id: uuidv4(),
			projectId:
				localStorage.getItem("user.prefs.projectId") || config.dummyProjectId,
		};

		// create new task state with new task included
		const newTasks = this.state.tasks.push(newTaskWithID);

		// update state
		this.setState({
			tasks: newTasks,
		});

		// TODO: make API call to add task in DB
	}

	editTask(editedTask) {
		// get current task state
		const currentTasks = this.state.tasks;

		// get all tasks that aren't the edited one: use IDs
		const withoutEdited = currentTasks.filter(
			(task) => task.id !== editedTask.id
		);

		// create new task state with new task included
		const newTasks = withoutEdited.push(editedTask);

		// update state
		this.setState({
			tasks: newTasks,
		});

		// TODO: make API call to update the task in DB.
	}

	hideEditor() {
		this.setState({ ...this.state, showEditor: false });
	}

	showEditor() {
		this.setState({ ...this.state, showEditor: true });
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
		this.setState({
			editorTask: task,
			editorNewTaskStatus: null,
		});

		this.showEditor();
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
