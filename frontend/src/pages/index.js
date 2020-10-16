import React from "react";
import { Router } from "@reach/router";

// libs
import { getActive } from "../projects";
import API from "../api";

// Our components
import Tasks from "../components/pages/tasks";
import Landing from "../components/pages/landing";
import Loading from "../components/pages/loading";
import NewProjectPrompt from "../components/projects/newPrompt";

// get msal obj to validate login
import { msal, loginRequest } from "../auth/provider";
import { dummyProjectId } from "../config";

// set up lazy components
const Settings = React.lazy(() => import("../components/pages/settings"));
const Projects = React.lazy(() => import("../components/pages/projects"));
const Graphs = React.lazy(() => import("../components/pages/graphs"));

const Lazy = ({ Component, ...props }) => (
	<React.Suspense fallback={<Loading />}>
		<Component {...props} />
	</React.Suspense>
);

// set up router
const Content = ({ msalObj }) => (
	<Router style={{ height: "100%" }}>
		<Tasks path="/" msal={msalObj} />
		<Lazy
			path="settings"
			Component={Settings}
			logoutFunction={() => msalObj.logout()}
			account={msalObj.getAccount()}
		/>
		<Lazy path="projects" Component={Projects} />
		<Lazy path="graphs" Component={Graphs} />
	</Router>
);

class Home extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = msal();

		if (msalObj.getAccount() !== null) {
			// set active project
			getActive();

			// get projects list
			const projects = JSON.parse(localStorage.getItem("projects"));

			// if no projects in storage
			if (!projects) {
				// fetch from API (may require redirect)
				API.fetchProjects().then((project) => {
					if (project) {
						// we got a project back
						// set an active project
						getActive();

						// set page to show router
						this.setState({ content: <Content msalObj={msalObj} /> });
					} else {
						// we got nothing, so show new project prompt
						this.setState({ content: <NewProjectPrompt /> });
					}
				});
			} else {
				// if we have projects, we must have an active project
				this.setState({
					content: <Content msalObj={msalObj} />,
				});
			}
		} else {
			this.setState({
				content: (
					<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
				),
			});
		}
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Home;
