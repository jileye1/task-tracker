import React from "react";

import { Icon } from "react-bulma-components";

import { Icon as Iconify } from "@iconify/react";
import estimate from "@iconify/icons-ic/round-schedule";
import completion from "@iconify/icons-ic/round-timelapse";

import Style from "./style/timeSummary.module.sass";

export default ({ task }) => (
	<div className={Style.container}>
		<div className={Style.item}>
			<Icon className={Style.iconContainer}>
				<Iconify icon={estimate} className={Style.icon} />
			</Icon>
			<span className={Style.number}>{task.estimate || 0}</span>
			<span className={Style.desc}>
				{"hour" + (task.estimate === 1 ? "" : "s")}
			</span>
		</div>
		{task.timelog && task.timelog.length > 0 && (
			<div className={Style.item}>
				<Icon className={Style.iconContainer}>
					<Iconify icon={completion} className={Style.icon} />
				</Icon>
				<span className={Style.number}>
					{task.timelog.reduce((acc, entry) => acc + Number(entry.amount), 0)}
				</span>
				<span className={Style.desc}>hours</span>
			</div>
		)}
	</div>
);
