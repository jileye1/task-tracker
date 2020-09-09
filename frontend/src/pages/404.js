import React from "react";

import Navbar from "../components/layout/navbar";
import Hero from "../components/layout/hero";
import Section from "../components/layout/section";
import Container from "../components/layout/container";
import Content from "../components/layout/content";

export default () => (
	<div>
		<Navbar></Navbar>
		<Hero title="404" subtitle="Not found" colour="warning"></Hero>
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
	</div>
);
