import React from "react";
import InputField from "../layout/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../layout/clickButton";


class EditTaskDialog extends React.Component {
	render() {
		return (
      <div className={dialogStyle.modalBackground} style={{display: this.props.open ? 'block' : 'none'}}>
				<div className={dialogStyle.modalContent}>
		      <h2>Title:</h2>
					<InputField type="text" value={this.props.taskTitle}></InputField>
					<h2>Description:</h2>
					<InputField type="text" value={this.props.taskDesc}></InputField>
				<div>
					<ClickButton text="Save" icon="" onClick={() => {}}></ClickButton>
					<ClickButton text="Discard" icon="" onClick={() => {}}}></ClickButton>
				</div>
	      </div>
      </div>
		);
	}
}

export default EditTaskDialog;
