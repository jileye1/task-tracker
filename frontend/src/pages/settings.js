import React from "react";

import SettingsPage from "../components/pages/settings";
import Loading from "../components/layout/loading";
import Landing from "../components/layout/landing";

// get msal
import * as Msal from "msal";

// get msal obj to validate login
import { msalConf, loginRequest, authCallback } from "../auth/provider";

class Settings extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = new Msal.UserAgentApplication(msalConf);

		msalObj.handleRedirectCallback(authCallback);

		this.setState({
			content:
				msalObj.getAccount() !== null ? (
					<SettingsPage
						logoutFunction={() => msalObj.logout()}
						account={msalObj.getAccount()}
					/>
				) : (
					<Landing loginFunction={() => msalObj.loginRedirect(loginRequest)} />
				),
		});
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Settings;
