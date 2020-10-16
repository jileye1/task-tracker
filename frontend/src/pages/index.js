import React from "react";

// libs
import { getActive } from "../projects";

// Our components
import Tasks from "../components/pages/tasks";
import Landing from "../components/pages/landing";
import Loading from "../components/pages/loading";
import ChooseProjectPrompt from "../components/projects/choosePrompt";
import NewProjectPrompt from "../components/projects/newPrompt";

// get msal obj to validate login
import { msal, loginRequest } from "../auth/provider";
import { dummyProjectId } from "../config";

class Home extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = msal();

		let pageContent = (
			<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
		);

		if (msalObj.getAccount() !== null) {
			// get active project
			const activeProject = getActive();

			const activeProjectId = activeProject ? activeProject.id : dummyProjectId;

			if (activeProjectId) {
				pageContent = <Tasks msal={msalObj} />;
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
