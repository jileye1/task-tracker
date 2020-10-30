import React from "react";
import { Router } from "@reach/router";

// libs
import { setActive, getActive } from "../lib/projects";
import API from "../api";

// Our components
import Dashboard from "../components/pages/dashboard";
import Landing from "../components/pages/landing";
import Loading from "../components/pages/loading";
import Onboard from "../components/projects/onboard";

// get msal obj to validate login
import { msal, loginRequest, apiRequest } from "../auth/provider";

// set up lazy components
const Tasks = React.lazy(() => import("../components/pages/tasks"));
const Settings = React.lazy(() => import("../components/pages/settings"));
const Projects = React.lazy(() => import("../components/pages/projects"));
const Graphs = React.lazy(() => import("../components/pages/graphs"));

const Lazy = ({ Component, ...props }) => (
	<React.Suspense fallback={<Loading sidebar />}>
		<Component {...props} />
	</React.Suspense>
);

// set up router
const Content = ({
	msalObj,
	projectDeleted,
	initialProject,
	accessToken,
	refreshTrigger,
}) => (
	<Router style={{ height: "100%" }}>
		<Dashboard
			path="/"
			msal={msalObj}
			initialProj={initialProject}
			accessToken={accessToken}
			refreshTrigger={refreshTrigger}
		/>
		<Lazy
			Component={Tasks}
			path="/tasks"
			msal={msalObj}
			projectDeleted={projectDeleted}
			initialProj={initialProject}
			accessToken={accessToken}
			refreshTrigger={refreshTrigger}
		/>
		<Lazy
			path="settings"
			Component={Settings}
			logoutFunction={() => msalObj.logout()}
			account={msalObj.getAccount()}
			projectDeleted={projectDeleted}
			accessToken={accessToken}
			refreshTrigger={refreshTrigger}
		/>
		<Lazy
			path="projects"
			Component={Projects}
			msal={msalObj}
			accessToken={accessToken}
			refreshTrigger={refreshTrigger}
		/>
		<Lazy
			path="graphs"
			Component={Graphs}
			accessToken={accessToken}
			refreshTrigger={refreshTrigger}
		/>
	</Router>
);

class Home extends React.Component {
	state = { content: <Loading /> };

	// trigger to update content if a project is created for the first time
	projectCreated(project) {
		this.setState({
			content: (
				<Content
					msalObj={msal()}
					projectDeleted={this.projectDeleted.bind(this)}
					initialProject={project}
				/>
			),
		});
	}

	// if project is somehow deleted
	projectDeleted() {
		// get active project
		const newProject = getActive();

		if (newProject) {
			this.setState({
				content: (
					<Content
						msalObj={msal()}
						projectDeleted={this.projectDeleted.bind(this)}
						refreshTrigger={this.refreshTrigger.bind(this)}
					/>
				),
			});
		} else {
			this.setState({
				content: (
					<Onboard
						msal={msal()}
						projectTrigger={this.projectCreated.bind(this)}
						refreshTrigger={this.refreshTrigger.bind(this)}
					/>
				),
			});
		}
	}

	componentDidMount() {
		const msalObj = msal();

		if (msalObj.getAccount() !== null) {
			// set active project
			setActive();

			// perform initial fetch
			msalObj
				.acquireTokenSilent(apiRequest)
				.then((token) => this.initialFetch(msalObj, token))
				.catch((error) => {
					this.setState({
						content: <Loading />,
					});
					msalObj.acquireTokenRedirect(apiRequest);
				});
		} else {
			this.setState({
				content: (
					<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
				),
			});
		}
	}

	initialFetch(msalObj, accessToken) {
		const mustUpdateUserDB = JSON.parse(
			localStorage.getItem("user.info.update")
		);

		if (mustUpdateUserDB) {
			// get user data from MSAL
			const user = {
				id: msalObj.getAccount().accountIdentifier,
				name: msalObj.getAccount().name,
				email: msalObj.getAccount().idToken.emails[0],
			};

			// call API
			API.updateUser(user, accessToken).then((res) => {
				if (res === "success") {
					localStorage.setItem("user.info.update", "false");
				}
			});
		}

		// get projects list
		const projects = JSON.parse(localStorage.getItem("projects"));

		if (projects && projects.length > 0) {
			// if we have projects, we must have an active project
			this.setState({
				content: (
					<Content
						msalObj={msalObj}
						projectDeleted={this.projectDeleted.bind(this)}
						accessToken={accessToken}
						refreshTrigger={this.refreshTrigger.bind(this)}
					/>
				),
			});
		} else {
			// if no projects in storage
			// fetch from API (may require redirect)
			API.fetchProjects(
				msalObj.getAccount().accountIdentifier,
				accessToken
			).then((projects) => {
				if (projects && projects.length > 0) {
					// we got a project back
					// set an active project
					setActive();

					// set page to show router
					this.setState({
						content: (
							<Content
								msalObj={msalObj}
								projectDeleted={this.projectDeleted.bind(this)}
								accessToken={accessToken}
								refreshTrigger={this.refreshTrigger.bind(this)}
							/>
						),
					});
				} else {
					// we got nothing, so show new project prompt
					this.setState({
						content: (
							<Onboard
								msal={msalObj}
								projectTrigger={this.projectCreated.bind(this)}
								accessToken={accessToken}
								refreshTrigger={this.refreshTrigger.bind(this)}
							/>
						),
					});
				}
			});
		}
	}

	/**
	 * Launched when MSAL requires a token refresh
	 */
	refreshTrigger() {
		this.setState({
			content: <Loading sidebar />,
		});
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Home;
