import React from "react";
// import { Icon, InlineIcon } from "@iconify/react";
import Style from "../style/sidebar.module.sass";

export default () => (
	<div className={Style.sidebar}>
		<a href="/" className={Style.item}>
			<span className="iconify" data-icon="ic:round-home"></span>
			<span className="sidebar-label">Home</span>
		</a>
		<a href="/" className={Style.active}>
			<span className="iconify" data-icon="ic:round-dashboard"></span>
			<span className="sidebar-label">Tasks</span>
		</a>
		<a href="/projects" className={Style.item}>
			<span className="iconify" data-icon="ic:round-group-work"></span>
			<span className="sidebar-label">Projects</span>
		</a>
		<a href="/taskGraphs" className={Style.item}>
			<span className="iconify" data-icon="ic:round-insert-chart"></span>
			<span className="sidebar-label">Graphs</span>
		</a>
	</div>
);
