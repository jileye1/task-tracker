import React from "react";

import { Container, Hero, Heading } from "react-bulma-components";

import Navbar from "../components/layout/navbar";

export default () => (
	<>
		<Navbar></Navbar>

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
	</>
);
