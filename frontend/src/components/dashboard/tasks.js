import React from "react";
import { Link } from "@reach/router";

import { Box, Heading, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import tasksIcon from "@iconify/icons-ic/round-dashboard";

import Style from "./style/project.module.sass";

import Summary from "../projects/taskSummary";

export default ({ tasks }) => (
	<Box className={Style.box}>
		<Heading size={4}>Task Summary</Heading>
		<Summary tasks={tasks} />
		<Button.Group>
			<Button renderAs={Link} to="/tasks">
				<Icon>
					<Iconify icon={tasksIcon} width="100%" height="100%" />
				</Icon>
				<span>View tasks</span>
			</Button>
		</Button.Group>
	</Box>
);
