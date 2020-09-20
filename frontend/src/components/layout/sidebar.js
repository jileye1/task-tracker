import React from "react";
import Style from "../style/sidebar.module.sass";
import { Icon, InlineIcon } from "@iconify/react";

// icons
import home from "@iconify/icons-ic/round-home";
import tasks from "@iconify/icons-ic/round-dashboard";
import projects from "@iconify/icons-ic/round-group-work";
import graphs from "@iconify/icons-ic/round-insert-chart";

export default () => (
	<div className={Style.sidebar}>
		<a href="/" className={Style.item}>
			<div className="icon">
				<Icon icon={home} width="100%" height="100%" />
			</div>
			<span className={Style.label}>Home</span>
		</a>
		<a href="/" className={`${Style.active} ${Style.item}`}>
			<i className="icon">
				<Icon icon={tasks} width="100%" height="100%" />
			</i>
			<span className={Style.label}>Tasks</span>
		</a>
		<a href="/projects" className={Style.item}>
			<i className="icon">
				<Icon icon={projects} width="100%" height="100%" />
			</i>
			<span className={Style.label}>Projects</span>
		</a>
		<a href="/taskGraphs" className={Style.item}>
			<i className="icon">
				<Icon icon={graphs} width="100%" height="100%" />
			</i>
			<span className={Style.label}>Graphs</span>
		</a>
	</div>
);
