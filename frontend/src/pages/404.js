import React from "react";

import {
	Container,
	Section,
	Hero,
	Content,
	Heading,
} from "react-bulma-components";

// our components
import Navbar from "../components/layout/navbar";

export default () => (
	<>
		<Navbar></Navbar>
		<Hero color="warning">
			<Hero.Body>
				<Container>
					<Heading>404</Heading>
					<Heading subtitle size={5}>
						Not found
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
	</>
);
