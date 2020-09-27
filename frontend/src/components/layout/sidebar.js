import React from "react";
import Style from "../style/sidebar.module.sass";
import config from "../../config";

import { Icon as Iconify } from "@iconify/react";
import { Icon } from "react-bulma-components";

// logo
import logo from "../../images/logoBlack.svg";

// icons
import tasks from "@iconify/icons-ic/round-dashboard";
import projects from "@iconify/icons-ic/round-group-work";
import graphs from "@iconify/icons-ic/round-insert-chart";
import settings from "@iconify/icons-ic/round-settings";

// page checking function
function thisPage(current) {
	// gets the end of the url, such as "projects"
	const route = window.location.pathname.split("/")[1];

	return current === route;
}

// style setting function
function autoActive(itemPage) {
	if (thisPage(itemPage)) return Style.active;
	else return "";
}

export default () => (
	<div className={Style.sidebar}>
		<div className={`${Style.logo}`}>
			<Icon>
				<img
					src={logo}
					alt={`${config.title} logo`}
					width="100%"
					height="100%"
				></img>
			</Icon>
			<span className={Style.label}>Timesheet</span>
		</div>
		<a href="/" className={`${Style.item} ${autoActive("")}`}>
			<i className="icon">
				<Iconify icon={tasks} width="100%" height="100%" />
			</i>
			<span className={`${Style.label}`}>Tasks</span>
		</a>
		<a href="/projects" className={`${Style.item} ${autoActive("projects")}`}>
			<i className="icon">
				<Iconify icon={projects} width="100%" height="100%" />
			</i>
			<span className={Style.label}>Projects</span>
		</a>
		<a href="/graphs" className={`${Style.item} ${autoActive("graphs")}`}>
			<i className="icon">
				<Iconify icon={graphs} width="100%" height="100%" />
			</i>
			<span className={Style.label}>Graphs</span>
		</a>
		<a
			href="/settings"
			className={`${Style.item} ${Style.settings} ${autoActive("settings")}`}
		>
			<Icon>
				<Iconify icon={settings} width="100%" height="100%" />
			</Icon>
			<span className={Style.label}>Settings</span>
		</a>
	</div>
);
