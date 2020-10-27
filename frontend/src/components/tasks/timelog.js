import React from "react";

import { Card, Content } from "react-bulma-components";

import TimelogTable from "../tasks/timelogTable"

export default () => (
	<>
		<Card>
			<Card.Header>
				<Card.Header.Title>Time Log</Card.Header.Title>
			</Card.Header>
			<Card.Content>
				<Content>
					{/* <p>User time spent on tasks (placeholder)</p> */}
					{/* <TimelogTable>
					</TimelogTable> */}
				</Content>
			</Card.Content>
			<Card.Footer>
				<Card.Footer.Item>Add time</Card.Footer.Item>
				<Card.Footer.Item>View graph</Card.Footer.Item>
			</Card.Footer>
		</Card>
	</>
);
