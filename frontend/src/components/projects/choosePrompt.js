import React from "react";

import Page from "../layout/page";

import { Section, Heading, Button, Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import go from "@iconify/icons-ic/round-arrow-forward";

export default () => (
	<Page>
		<Section>
			<Heading>Tasks</Heading>
			<Heading size={5}>You don't have an active project.</Heading>
			<p>Choose one in the projects section.</p>
			<Button
				color="primary"
				size="medium"
				renderAs="a"
				href="projects"
				className="projectPromptButton"
			>
				<span>
					Go to <b>Projects</b>
				</span>
				<Icon>
					<Iconify icon={go} width="100%" height="100%" />
				</Icon>
			</Button>
		</Section>
	</Page>
);
