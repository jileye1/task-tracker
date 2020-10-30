import React from "react";

import Head from "../meta/head";

import {
	Section,
	Container,
	Heading,
	Icon,
	Loader,
} from "react-bulma-components";

import Logo from "../../images/logo.svg";
import Page from "../layout/page";

// style
import Style from "../style/loading.module.sass";

const Content = ({logo}) => (
	<Section>
		<Container className={Style.loading}>
			{logo && <Icon size="large" className={Style.logo}>
				<Logo />
			</Icon>}
			<Loader className={Style.spinner} />
			<Heading subtitle size={4}>
				Loading
			</Heading>
			<noscript>
				<Heading subtitle size={6}>
					This app needs JavaScript to run.
				</Heading>
			</noscript>
		</Container>
	</Section>
);

export default ({ sidebar }) => (
	<>
		{sidebar ? (
			<Page>
				<Content />
			</Page>
		) : (
			<>
				<Head />
				<Content logo />
			</>
		)}
	</>
);
