import React from "react";

import { Container, Hero, Heading } from "react-bulma-components";

// import layout
import Page from "../components/layout/page";

export default () => (
	<Page>
		<Hero color="info">
			<Hero.Body>
				<Container>
					<Heading>Not implemented</Heading>
					<Heading subtitle size={5}>
						The projects page will be here when work on it begins.
					</Heading>
				</Container>
			</Hero.Body>
		</Hero>
	</Page>
);
