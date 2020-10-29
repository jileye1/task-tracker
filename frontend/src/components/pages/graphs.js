import React from "react";

import { Container, Hero, Heading } from "react-bulma-components";

// layout
import Page from "../layout/page";

// // import API
// import API from "../../api";
// import { getActive } from "../../lib/projects";

// class Graphs extends React.Component {
// 	state = {
// 		complete
// 	}
// 	getProjectTasks(){
// 		const activeProj = getActive();
// 		const projectId = activeProj.id;
// 	}

// }

export default () => (
	<Page>
		<Hero color="info">
			<Hero.Body>
				<Container>
					<Heading>Not implemented</Heading>
					<Heading subtitle size={5}>
						The graphs page will be here when work on it begins.
					</Heading>
				</Container>
			</Hero.Body>
		</Hero>
	</Page>
);
