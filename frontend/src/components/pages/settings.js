import React from "react";
import md5 from "md5";

import {
	Section,
	Heading,
	Card,
	Image,
	Columns,
	Dropdown,
	Icon,
	Button,
} from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import down from "@iconify/icons-ic/round-keyboard-arrow-down";

// layout
import Page from "../layout/page";

// style
import Style from "../style/settings.module.sass";

export default class Settings extends React.Component {
	state = {
		selectedProject: "",
	};

	componentDidMount() {
		// get pre-emptive session storage project
		const referred = sessionStorage.getItem("settings.project");

		if (referred) {
			this.setState(
				{ selectedProject: referred },
				sessionStorage.removeItem("settings.project")
			);
		}
	}

	onProjectChange(selectedProject) {
		this.setState({ selectedProject });
	}

	render() {
		const email =
			this.props.account && this.props.account.idTokenClaims["emails"][0];

		const projects = JSON.parse(localStorage.getItem("projects"));

		return (
			<Page>
				<Section className={Style.title}>
					<Heading>Settings</Heading>
				</Section>
				<Section>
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
									<Heading size={5}>
										{this.props.account && this.props.account.name}
									</Heading>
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
							<Card.Footer.Item onClick={this.props.logoutFunction}>
								Log out
							</Card.Footer.Item>
						</Card.Footer>
					</Card>
				</Section>
				{projects && (
					<Section id="project">
						<Heading size={4}>Project</Heading>
						<Dropdown
							className={Style.dropdown}
							value={this.state.selectedProject}
							onChange={this.onProjectChange.bind(this)}
						>
							{projects.map((project) => (
								<Dropdown.Item renderAs="a" value={project.id} key={project.id}>
									{project.title || "Untitled Project"}
								</Dropdown.Item>
							))}
						</Dropdown>
					</Section>
				)}
			</Page>
		);
	}
}
