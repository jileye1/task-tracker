import React from "react";

import { Card, Icon, Content } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import arrowDown from "@iconify/icons-ic/round-keyboard-arrow-down";

export default () => (
	<>
		<Card>
			<Card.Header>
				<Card.Header.Title>Time Log</Card.Header.Title>
				<Card.Header.Icon>
					<Icon>
						<Iconify icon={arrowDown} width="100%" height="100%" />
					</Icon>
				</Card.Header.Icon>
			</Card.Header>
			<Card.Content>
				<Content>
					<p>User time spent on tasks (placeholder)</p>
				</Content>
			</Card.Content>
			<Card.Footer>
				<Card.Footer.Item>Add time</Card.Footer.Item>
				<Card.Footer.Item>View graph</Card.Footer.Item>
			</Card.Footer>
		</Card>
	</>
);
