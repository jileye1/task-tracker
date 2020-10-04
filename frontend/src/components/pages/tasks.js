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

// import custom style
import Style from "../style/taskPage.module.sass";

class Tasks extends React.Component {
	state = {
		tasks: [],
		showEditor: false,
		editorTask: null,
		editorNewTask: false,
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
		const projectId =
			(prefs && prefs.project) || "951bc569-0981-45af-a10c-a5fc61ab72f7";

		fetchTasks(projectId).then((tasks) => {
			if (typeof tasks === "object") {
				this.setState({ ...this.state, tasks: tasks });
			}
		});
	}

	hideEditor() {
		this.setState({ ...this.state, showEditor: false });
	}

	showEditor() {
		this.setState({ ...this.state, showEditor: true });
	}

	addTaskButton(category) {
		// create a basic task
		const newTask = {
			status: category,
		};

		this.setState({
			...this.state,
			editorTask: newTask,
			editorNewTask: true,
		});

		this.showEditor();
	}

	editTaskButton(task) {
		// update task state
		this.setState({
			...this.state,
			editorTask: task,
			editorNewTask: false,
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
						new={this.state.editorNewTask}
						hideEditor={this.hideEditor.bind(this)}
					/>
				</Section>
			</Page>
		);
	}
}

export default Tasks;
