import React from "react";

import { Section, Heading } from "react-bulma-components";

// layout
import Page from "../layout/page";

// components
import Project from "../dashboard/project";

export default class Dashboard extends React.Component {
	render() {
		return (
			<Page>
				<Section>
					<Heading>Dashboard</Heading>
					<Project
						project={{
							title: "Demo",
						}}
					/>
				</Section>
			</Page>
		);
	}
}
