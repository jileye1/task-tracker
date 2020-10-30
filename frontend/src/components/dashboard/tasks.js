import React from "react";
import { Link } from "@reach/router";

import { Box, Heading, Button, Icon } from "react-bulma-components";
import { Icon as Iconify } from "@iconify/react";
import tasksIcon from "@iconify/icons-ic/round-dashboard";

import Style from "./style/tasks.module.sass";

import Summary from "../projects/taskSummary";
import TaskStatus from "../graphs/taskStatus";

export default ({ tasks }) => (
	<Box className={Style.box}>
		<Heading size={4}>Tasks</Heading>

		<TaskStatus tasks={tasks} />
		<Summary className={Style.tasks} tasks={tasks} center canCollapse={false} />

		<Button color="primary" className={Style.link} renderAs={Link} to="/tasks">
			<Icon>
				<Iconify icon={tasksIcon} width="100%" height="100%" />
			</Icon>
			<span>View tasks</span>
		</Button>
	</Box>
);
