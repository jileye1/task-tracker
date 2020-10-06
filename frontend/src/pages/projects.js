import React from "react";

import ProjectsPage from "../components/pages/projects";
import Loading from "../components/pages/loading";

// get msal obj to validate login
import { msal } from "../auth/provider";

class Projects extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = msal();

		if (msalObj.getAccount() !== null)
			this.setState({
				content: <ProjectsPage />,
			});
		else window.location = window.location.origin;
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Projects;
