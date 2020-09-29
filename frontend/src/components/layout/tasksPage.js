import React from "react";

import { Section, Heading } from "react-bulma-components";

// task list
import Board from "../tasks/board";

// import layout
import Page from "./page";

// import custom style
import Style from "../style/taskPage.module.sass";

export default () => {
	return (
		<Page className={Style.page}>
			<Section className="body">
				<Heading>Tasks</Heading>
				<Board></Board>
			</Section>
		</Page>
	);
};
