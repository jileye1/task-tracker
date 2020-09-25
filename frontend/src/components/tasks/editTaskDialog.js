import React from "react";
import InputField from "../layout/inputField";
import dialogStyle from "../style/dialog.module.sass";
import ClickButton from "../layout/clickButton";


class EditTaskDialog extends React.Component {
	render() {
		return (
      <div>
			<dialog open={this.props.open} style={dialogStyle}>
      <span>{this.props.taskTitle}</span>
      <span>{this.props.taskDesc}</span>
			<InputField type="text" value={this.props.taskTitle}></InputField>
			<InputField type="text" value={this.props.taskDesc}></InputField>
      </dialog>
      </div>
		);
	}
}

export default EditTaskDialog;
