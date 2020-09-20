import React from "react";

// <InputField type="text" placeholder="Description" value=... onChange...></InputField>

class InputField extends React.Component {
	render() {
		return (
			<input
				type={this.props.type}
				placeholder={this.props.placeholder}
				value={this.props.value}
				onChange={(e) => this.props.onChange(e.target.value)}
			/>
		);
	}
}

export default InputField;
