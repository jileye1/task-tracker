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
			<Icon icon={home} />
			<span className="sidebar-label">Home</span>
		</a>
		<a href="/" className={Style.active}>
			<Icon icon={tasks} />
			<span className="sidebar-label">Tasks</span>
		</a>
		<a href="/projects" className={Style.item}>
			<Icon icon={projects} />
			<span className="sidebar-label">Projects</span>
		</a>
		<a href="/taskGraphs" className={Style.item}>
			<Icon icon={graphs} />
			<span className="sidebar-label">Graphs</span>
		</a>
	</div>
);
