import React from "react";

import { Box, Heading } from "react-bulma-components";

import TaskStatus from "../graphs/taskStatus";

import Style from "./style/taskStatus.module.sass";

export default ({ tasks }) => (
	<Box className={Style.box}>
		<Heading size={4}>Task Status</Heading>
		<TaskStatus tasks={tasks} />
	</Box>
);
