import React from "react";

import GraphsPage from "../components/pages/graphs";
import Loading from "../components/pages/loading";

// get msal obj to validate login
import { msal } from "../auth/provider";

class Graphs extends React.Component {
	constructor(props) {
		super(props);
		this.state = { content: <Loading /> };
	}

	componentDidMount() {
		const msalObj = msal();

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
