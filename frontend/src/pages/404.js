import React from "react";

import {
	Section,
	Container,
	Content,
	Hero,
	Heading,
} from "react-bulma-components";

// layout
import Page from "../components/layout/page";

export default () => (
	<Page>
		<Hero color="warning">
			<Hero.Body>
				<Container>
					<Heading>404</Heading>
					<Heading subtitle size={5}>
						Not found.
					</Heading>
				</Container>
			</Hero.Body>
		</Hero>
		<Section>
			<Container>
				<Content>
					<h2>We couldn't find that page</h2>
					<p>It might not exist or we pointed you in the wrong direction.</p>
					<p>
						<a href="/">Click here</a> to go home.
					</p>
				</Content>
			</Container>
		</Section>
	</Page>
);
