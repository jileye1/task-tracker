import React from "react";

import {
	Modal,
	Field,
	Control,
	Label,
	Input,
	Textarea,
} from "react-bulma-components";

import InputField from "../elements/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../elements/clickButton";

class Editor extends React.Component {
	state = {
		task: this.props.task,
		show: false,
	};

	componentWillReceiveProps(nextProps) {
		if (this.state.task !== nextProps.task) {
			this.setState({
				...this.state,
				task: nextProps.task,
			});
		}
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			if (this.props.isEditting) {
				// Code to update task goes here
			} else {
				// Code to add new task goes here
			}
		}

		this.props.handleClose();
	}

	_set(event) {
		const property = event.target.name;
		const value = event.target.value;

		const newTask = {
			...this.state.task,
			[property]: value,
		};

		// modify task state
		this.setState({ ...this.state, task: newTask });
	}

	render() {
		return (
			<div
				className={dialogStyle.modalBackground}
				style={{ display: this.props.open ? "block" : "none" }}
			>
				<div className={dialogStyle.modalContent}>
					<h1>{this.props.isEditting ? "Edit Task" : "New Task"}</h1>
					<div className={dialogStyle.flexContent}>
						<h2>Title:</h2>
						<input
							type="text"
							placeholder="Enter title"
							value={this.state.task.title}
							name="title"
							onChange={(e) => this._set(e)}
						/>
						<h2>Description:</h2>
						<input
							type="text"
							placeholder="Enter description"
							value={this.state.task.description}
							name="description"
							onChange={(e) => this._set(e)}
						/>
					</div>
					<ClickButton
						text={this.props.isEditting ? "Save" : "Add"}
						icon=""
						onClick={() => this.closeDialog(true)}
					></ClickButton>
					<ClickButton
						text={this.props.isEditting ? "Discard" : "Cancel"}
						icon=""
						onClick={() => this.closeDialog(false)}
					></ClickButton>
				</div>
			</div>
		);
	}
}

export default Editor;
