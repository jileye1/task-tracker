import React from "react";
import InputField from "../layout/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../layout/clickButton";


class EditTaskDialog extends React.Component {

	closeDialog(shouldSave){
			if (shouldSave) {
					// Code to update task goes here
			}

			this.props.handleClose();
	}

	setTitle(event){
			console.log(event.target.value);
	}

	setDesc(event){
			console.log(event.target.value);
	}

	render() {
		return (
      <div className={dialogStyle.modalBackground} style={{display: this.props.open ? 'block' : 'none'}}>
				<div className={dialogStyle.modalContent}>
		      <h2>Title:</h2>
					<InputField type="text" placeholder="Enter title" value={this.props.task.title} onChange={(e) => this.setTitle(e)}></InputField>
					<h2>Description:</h2>
					<InputField type="text" placeholder="Enter description" value={this.props.task.description} onChange={(e) => this.setDesc(e)}></InputField>
					<span>
						<ClickButton text="Save" icon="" onClick={() => this.closeDialog(true)}></ClickButton>
						<ClickButton text="Discard" icon="" onClick={() => this.closeDialog(false)}></ClickButton>
					</span>
	      </div>
      </div>
		);
	}
}

export default EditTaskDialog;
