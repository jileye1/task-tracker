import React from "react";

import ProjectsPage from "../components/pages/projects";
import Loading from "../components/pages/loading";

// get msal
import * as Msal from "msal";

// get msal obj to validate login
import { msalConf, authCallback } from "../auth/provider";

class Projects extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = new Msal.UserAgentApplication(msalConf);

		msalObj.handleRedirectCallback(authCallback);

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
