import React from "react";

import { Section } from "react-bulma-components";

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
				<h2 className="title">Tasks</h2>
				<Board></Board>
			</Section>
		</Page>
	);
};
