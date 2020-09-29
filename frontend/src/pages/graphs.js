import React from "react";

import GraphsPage from "../components/pages/graphs";
import Loading from "../components/pages/loading";

// get msal
import * as Msal from "msal";

// get msal obj to validate login
import { msalConf, authCallback } from "../auth/provider";

class Graphs extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = new Msal.UserAgentApplication(msalConf);

		msalObj.handleRedirectCallback(authCallback);

		if (msalObj.getAccount() !== null)
			this.setState({
				content: <GraphsPage />,
			});
		else window.location = window.location.origin;
	}

	render() {
		return <>{this.state.content}</>;
	}
}

export default Graphs;
