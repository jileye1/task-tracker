import React from "react";

import { Section, Heading, Card, Icon } from "react-bulma-components";

// layout
import Page from "../layout/page";

// style
import Style from "../style/settings.module.sass";

export default ({ logoutFunction, account }) => (
	<Page>
		<Section>
			<Heading>Settings</Heading>
			<Heading size={4}>Profile</Heading>

			<Card className={Style.profile}>
				<Card.Content>
					<Heading size={5}>{account && account.name}</Heading>
				</Card.Content>
				<Card.Footer renderAs="a">
					<Card.Footer.Item onClick={logoutFunction}>Log out</Card.Footer.Item>
				</Card.Footer>
			</Card>
		</Section>
	</Page>
);
