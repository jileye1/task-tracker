import React from "react";

import config from "../../config";
import Head from "../meta/head";

import {
	Section,
	Container,
	Hero,
	Heading,
	Button,
	Icon,
	Content,
	Footer,
	Columns,
} from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import arrow from "@iconify/icons-ic/round-arrow-forward";
import Logo from "../../images/logo.svg";
import LogoBlack from "../../images/logoBlack.svg";

// style
import Style from "../style/landing.module.sass";

class Landing extends React.Component {
	constructor(props) {
		super(props);
	}

	render() {
		return (
			<>
				<Head />
				<Section>
					<Container>
						<Heading className={Style.logo}>
							<Icon size="large">
								<Logo width="100%" height="100%" />
							</Icon>
							<span>{config.title}</span>
						</Heading>
					</Container>
				</Section>
				<Hero color="primary" gradient>
					<Hero.Body>
						<Container>
							<Heading>Keep track of time</Heading>
							<Heading subtitle size={5}>
								{config.title} helps teams keep track of the time they spend on
								projects.
							</Heading>
							<Button
								color="primary"
								inverted
								size="medium"
								onClick={this.props.loginFunction}
							>
								<span>Sign in or sign up</span>
								<Icon>
									<Iconify icon={arrow} height="75%" width="75%" />
								</Icon>
							</Button>
						</Container>
					</Hero.Body>
				</Hero>
				<Section>
					<Container>
						<Content>
							<h2>Stay on top of work</h2>
							<p>Track the tasks you need to do with kanban boards.</p>
							<p>
								Managing progress is as easy as moving cards across columns.
							</p>
						</Content>
					</Container>
				</Section>
				<Section>
					<Container>
						<Content>
							<h2>Track the time you spend</h2>
							<p>
								Add time logs to your tasks to keep track of the time you spend
								on your projects.
							</p>
							<p>Let your team know how much time you're committing.</p>
						</Content>
					</Container>
				</Section>
				<Section>
					<Container>
						<Content>
							<h2>Keep teams accountable</h2>
							<p>
								Audit tools let team members keep each other in check, and lets
								teams work confidently together.
							</p>
							<p>
								Project managers, like university tutors, can moderate and keep
								track of how teams work together.
							</p>
						</Content>
					</Container>
				</Section>
				<Footer>
					<Container>
						<Columns centered>
							<Columns.Column narrow className={Style.footerLogo}>
								<Icon size="medium">
									<LogoBlack />
								</Icon>
							</Columns.Column>
							<Columns.Column>
								<Content>
									<p>
										<b>Timesheet</b> created by Team MJJJ. This is a group
										project by students at Monash University for FIT2101.
									</p>
									<p>
										Frontend powered by React and Gatsby and styled with Bulma.
										Backend powered by Microsoft Azure.
									</p>
								</Content>
							</Columns.Column>
						</Columns>
					</Container>
				</Footer>
			</>
		);
	}
}

export default Landing;
