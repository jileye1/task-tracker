import React, { useState, useEffect } from "react";
import { Link } from "@reach/router";
import Style from "../style/sidebar.module.sass";
import config from "../../config";

import { Icon as Iconify } from "@iconify/react";
import { Icon } from "react-bulma-components";

// logo
import Logo from "../../images/logo.svg";

// icons
import tasks from "@iconify/icons-ic/round-dashboard";
import projects from "@iconify/icons-ic/round-group-work";
import graphs from "@iconify/icons-ic/round-insert-chart";
import settings from "@iconify/icons-ic/round-settings";

export default ({ empty }) => {
	const [location, setLocation] = useState(null);

	useEffect(() => {
		setLocation(window.location.pathname.split("/")[1]);
	}, []);

	return (
		<div className={Style.sidebar}>
			<div className={`${Style.logo}`}>
				<Icon>
					<Logo width="100%" height="100%" />
				</Icon>
				<span className={Style.label}>{config.title}</span>
			</div>
			{!empty && (
				<>
					<Link
						to="/"
						className={`${Style.item} ${location === "" ? Style.active : ""}`}
					>
						<i className="icon">
							<Iconify icon={tasks} width="100%" height="100%" />
						</i>
						<span className={`${Style.label}`}>Tasks</span>
					</Link>
					<Link
						to="/projects"
						className={`${Style.item} ${
							location === "projects" ? Style.active : ""
						}`}
					>
						<i className="icon">
							<Iconify icon={projects} width="100%" height="100%" />
						</i>
						<span className={Style.label}>Projects</span>
					</Link>
					<Link
						to="/graphs"
						className={`${Style.item} ${
							location === "graphs" ? Style.active : ""
						}`}
					>
						<i className="icon">
							<Iconify icon={graphs} width="100%" height="100%" />
						</i>
						<span className={Style.label}>Graphs</span>
					</Link>
				</>
			)}
			<Link
				to="/settings"
				className={`${Style.item} ${Style.settings} ${
					location === "settings" ? Style.active : ""
				}`}
			>
				<Icon>
					<Iconify icon={settings} width="100%" height="100%" />
				</Icon>
				<span className={Style.label}>Settings</span>
			</Link>
		</div>
	);
};
