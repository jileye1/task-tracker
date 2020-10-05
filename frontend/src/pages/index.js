import React from "react";

// Our components
import Tasks from "../components/pages/tasks";
import Landing from "../components/pages/landing";
import Loading from "../components/pages/loading";
import ChooseProjectPrompt from "../components/projects/choosePrompt";
import NewProjectPrompt from "../components/projects/newPrompt";

// get msal
import * as Msal from "msal";

// get msal obj to validate login
import { msalConf, loginRequest, authCallback } from "../auth/provider";
import config from "../config";

class Home extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = new Msal.UserAgentApplication(msalConf);

		msalObj.handleRedirectCallback(authCallback(msalObj));

		let pageContent = (
			<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
		);

		if (msalObj.getAccount() !== null) {
			// get user projects, active project from localstorage
			const projects = JSON.parse(localStorage.getItem("user.projects"));
			const prefs = JSON.parse(localStorage.getItem("user.prefs"));
			const activeProject = prefs ? prefs.project : config.dummyProjectId;

			// currently forcing this to true until project management is implemented
			if (projects || true) {
				if (activeProject) {
					pageContent = <Tasks msal={msalObj} />;
				} else {
					pageContent = <ChooseProjectPrompt />;
				}
			} else {
				pageContent = <NewProjectPrompt />;
			}
		}

		this.setState({
			content: pageContent,
		});
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Home;
