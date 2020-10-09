import React from "react";

import SettingsPage from "../components/pages/settings";
import Loading from "../components/pages/loading";

// get msal obj to validate login
import { msal } from "../auth/provider";

class Settings extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = msal();

		if (msalObj.getAccount() !== null)
			this.setState({
				content: (
					<SettingsPage
						logoutFunction={() => msalObj.logout()}
						account={msalObj.getAccount()}
					/>
				),
			});
		else window.location = window.location.origin;
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Settings;
