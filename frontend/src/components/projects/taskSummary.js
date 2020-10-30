import React from "react";

import { Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import todo from "@iconify/icons-ic/round-hourglass-empty";
import doing from "@iconify/icons-ic/round-autorenew";
import done from "@iconify/icons-ic/round-check";

import Style from "./style/taskSummary.module.sass";

export default ({ tasks, canCollapse = true, center = false, className }) => (
	<div className={`${center ? Style.center : Style.left} ${className}`}>
		<div className={Style.item}>
			<Icon className={Style.iconContainer}>
				<Iconify icon={todo} className={Style.icon} />
			</Icon>
			<span className={Style.number}>
				{tasks.filter((task) => task.status === "toDo").length}
			</span>
			<span
				className={
					canCollapse ? `${Style.desc} ${Style.collapse}` : `${Style.desc}`
				}
			>
				to do
			</span>
		</div>
		<div className={Style.item}>
			<Icon className={Style.iconContainer}>
				<Iconify icon={doing} className={Style.icon} />
			</Icon>
			<span className={Style.number}>
				{tasks.filter((task) => task.status === "inProgress").length}
			</span>
			<span
				className={
					canCollapse ? `${Style.desc} ${Style.collapse}` : `${Style.desc}`
				}
			>
				in progress
			</span>
		</div>
		<div className={Style.item}>
			<Icon className={Style.iconContainer}>
				<Iconify icon={done} className={Style.icon} />
			</Icon>
			<span className={Style.number}>
				{tasks.filter((task) => task.status === "done").length}
			</span>
			<span
				className={
					canCollapse ? `${Style.desc} ${Style.collapse}` : `${Style.desc}`
				}
			>
				done
			</span>
		</div>
	</div>
);
