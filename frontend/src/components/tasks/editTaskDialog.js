import React from "react";
import InputField from "../layout/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../layout/clickButton";


class EditTaskDialog extends React.Component {
	render() {
		return (
      <div className={dialogStyle.modalBackground} style={this.props.open ? "display:block" : "display:none"}>
			<div className={dialogStyle.modalContent}>
      <span>{this.props.taskTitle}</span>
      <span>{this.props.taskDesc}</span>
			<InputField type="text" value={this.props.taskTitle}></InputField>
			<InputField type="text" value={this.props.taskDesc}></InputField>
      </div>
      </div>
		);
	}
}

export default EditTaskDialog;
