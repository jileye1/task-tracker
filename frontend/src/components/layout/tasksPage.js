import React from "react";

import { Section } from "react-bulma-components";

import Head from "../meta/head";
import Sidebar from "../layout/sidebar";

// task list
import Board from "../tasks/board";

// import layout
import Page from "./page";

export default () => {
	return (
		<Page>
			<Section className="body">
				<h2 className="title">Tasks</h2>
				<Board></Board>
			</Section>
		</Page>
	);
};
