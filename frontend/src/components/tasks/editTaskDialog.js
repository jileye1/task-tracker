import React from "react";

import InputField from "../elements/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../elements/clickButton";

class EditTaskDialog extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			title: this.props.task.title,
			description: this.props.task.description,
		};
	}

	componentWillReceiveProps(nextProps) {
		if (
			this.state.title !== nextProps.task.title ||
			this.state.description !== nextProps.task.description
		) {
			this.setState({
				title: nextProps.task.title,
				description: nextProps.task.description,
			});
		}
	}

	closeDialog(shouldSave) {
		if (shouldSave) {
			if (this.props.isEditting){
				// Code to update task goes here
		  } else {
				// Code to add new task goes here
			}
		}

		this.props.handleClose();
	}

	setTitle(event) {
		this.setState({ title: event.target.value });
	}

	setDesc(event) {
		this.setState({ description: event.target.value });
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
						<InputField
							type="text"
							placeholder="Enter title"
							value={this.state.title}
							onChange={(e) => this.setTitle(e)}
						></InputField>
						<h2>Description:</h2>
						<InputField
							type="text"
							placeholder="Enter description"
							value={this.state.description}
							onChange={(e) => this.setDesc(e)}
						></InputField>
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

export default EditTaskDialog;
