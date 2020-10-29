import React from "react";

import { Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import tasksIcon from "@iconify/icons-ic/round-dashboard";

import TaskSummary from "./taskSummary";

import Style from "./style/taskBlock.module.sass";

export default ({ tasks }) => (
	<div className={Style.block}>
		<div className={Style.header}>
			<Icon className={Style.headicon}>
				<Iconify icon={tasksIcon} width="100%" height="100%" />
			</Icon>
			<span>Tasks</span>
		</div>

		<TaskSummary tasks={tasks} />
	</div>
);
