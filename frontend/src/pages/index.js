import React from "react";

// Our components
import TasksPage from "../components/layout/tasksPage";
import Landing from "../components/pages/landing";
import Loading from "../components/pages/loading";

// get msal
import * as Msal from "msal";

// get msal obj to validate login
import { msalConf, loginRequest, authCallback } from "../auth/provider";

class Home extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = new Msal.UserAgentApplication(msalConf);

		msalObj.handleRedirectCallback(authCallback(msalObj));

		this.setState({
			content:
				msalObj.getAccount() !== null ? (
					<TasksPage msal={msalObj} />
				) : (
					<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
				),
		});
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Home;
