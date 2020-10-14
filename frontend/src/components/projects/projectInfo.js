import React from "react";
import { dummyProjectId } from "../../config";
import { Box, Button, Heading, Icon, Level } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import active from "@iconify/icons-ic/round-check";
import settings from "@iconify/icons-ic/round-settings";
import arrow from "@iconify/icons-ic/round-arrow-forward";

import Style from "../style/project.module.sass";

import Avatars from "../people/avatars";
import Summary from "./taskSummary";

function isActive(projectId) {
	// get prefs
	const prefs = JSON.parse(localStorage.getItem("user.prefs"));
	const active = prefs ? prefs.project : "2";

	if (projectId === active) return true;
	else return false;
}

const people = [
	{ email: "mcro0014@student.monash.edu" },
	{ email: "jiley1@student.monash.edu" },
];

export default ({ project }) => (
	<Box className={Style.project}>
		<Level>
			<Level.Side align="left">
				<Level.Item>
					<Heading size={4}>
						{project.title ? project.title : "Untitled Project"}
					</Heading>
				</Level.Item>
			</Level.Side>
			<Level.Side className={Style.right} align="right">
				<Level.Item>
					{isActive(project.id) ? (
						<Button renderAs="div" color="info">
							<Icon size="small">
								<Iconify icon={active} width="100%" height="100%" />
							</Icon>
							<span>Active</span>
						</Button>
					) : (
						<Button color="light">Set as active</Button>
					)}
				</Level.Item>
			</Level.Side>
		</Level>
		<Avatars people={people} />
		<Summary
			tasks={JSON.parse(localStorage.getItem(`${project.id}.tasks`)) || []}
		/>
		<Button color="light" fullwidth style={{ justifyContent: "left" }}>
			<Icon>
				<Iconify icon={settings} width="100%" height="100%" />
			</Icon>
			<span className={Style.label}>Settings</span>
			<Icon className={Style.arrow}>
				<Iconify icon={arrow} width="100%" height="100%" />
			</Icon>
		</Button>
	</Box>
);
