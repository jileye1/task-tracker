import React from "react";

import { Section, Heading, Columns, Button } from "react-bulma-components";

// task list
import Board from "../tasks/board";

// archive
import Archive from "../tasks/archive";

// import layout
import Page from "./page";

// import custom style
import Style from "../style/taskPage.module.sass";

export default () => {
	return (
		<Page className={Style.page}>
			<Section className="body">
				<Columns>
					<Columns.Column>
						<Heading>Tasks</Heading>
					</Columns.Column>
					<Columns.Column narrow>
						<Archive />
					</Columns.Column>
				</Columns>

				<Board></Board>
			</Section>
		</Page>
	);
};
