import React from "react";
import md5 from "md5";

import { Section, Heading, Card, Image, Columns } from "react-bulma-components";

// layout
import Page from "../layout/page";

// style
import Style from "../style/settings.module.sass";

export default ({ logoutFunction, account }) => {
	const email = account && account.idTokenClaims["emails"][0];

	return (
		<Page>
			<Section>
				<Heading>Settings</Heading>
				<Heading size={4}>Profile</Heading>

				<Card className={Style.profile}>
					<Card.Content>
						<Columns breakpoint="mobile">
							<Columns.Column narrow>
								<Image
									rounded
									size={64}
									src={`https://www.gravatar.com/avatar/${md5(
										email
									)}?d=identicon`}
									alt="your photo"
								/>
							</Columns.Column>
							<Columns.Column>
								<Heading size={5}>{account && account.name}</Heading>
								<Heading subtitle size={6}>
									{email}
								</Heading>
								<p className={Style.gravatar}>
									<small>
										Photo provided through{" "}
										<a href="https://gravatar.com">Gravatar</a>
									</small>
								</p>
							</Columns.Column>
						</Columns>
					</Card.Content>
					<Card.Footer renderAs="a">
						<Card.Footer.Item onClick={logoutFunction}>
							Log out
						</Card.Footer.Item>
					</Card.Footer>
				</Card>

				<Heading size={4}>Project</Heading>
			</Section>
		</Page>
	);
};
