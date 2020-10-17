import React from "react";

import Page from "../layout/page";

import { Section, Heading, Content } from "react-bulma-components";

import Style from "./style/onboard.module.sass";

import Create from "./createButton";

export default ({ projectTrigger }) => (
	<Page sidebarEmpty={true}>
		<Section>
			<Heading>Welcome</Heading>
			<Heading size={5}>Get started by making or joining a project.</Heading>
			<Content>
				<p>
					You can click the button below to create a project or you can ask
					someone to add you to theirs.
				</p>
				<p>
					If you're joining a project, please refresh after the project's admin
					adds you so that the app can detect the changes.
				</p>
			</Content>
			<div className={Style.button}>
				<Create />
			</div>
		</Section>
	</Page>
);
