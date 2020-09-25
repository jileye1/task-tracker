import React from "react";


class EditTaskDialog extends React.Component {
	render() {
		return (
      <div>
			<dialog open={this.props.open}>
      <span>{this.props.taskTitle}</span>
      <span>{this.props.taskDesc}</span>
      </dialog>
      </div>
		);
	}
}

export default EditTaskDialog;
