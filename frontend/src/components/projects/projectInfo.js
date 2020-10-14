import React from "react";
import { dummyProjectId } from "../../config";
import { Box, Button, Heading, Icon, Level } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import active from "@iconify/icons-ic/round-check";
import tasks from "@iconify/icons-ic/round-dashboard";
import graphs from "@iconify/icons-ic/round-insert-chart";
import settings from "@iconify/icons-ic/round-settings";

import Style from "../style/project.module.sass";

import Avatars from "../people/avatars";
import BlockButton from "./blockButton";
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
		<BlockButton icon={tasks} title="Tasks">
			<Summary
				tasks={
					JSON.parse(localStorage.getItem(`${dummyProjectId}.tasks`)) || []
				}
			/>
		</BlockButton>
		<BlockButton icon={graphs} title="Graphs" />
		<BlockButton icon={settings} title="Settings" />
	</Box>
);
