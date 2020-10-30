import React, { useState, useEffect } from "react";
import { Link } from "@reach/router";
import Style from "../style/sidebar.module.sass";
import config from "../../config";

import { Icon as Iconify } from "@iconify/react";
import { Icon } from "react-bulma-components";

// logo
import Logo from "../../images/logo.svg";

// icons
import home from "@iconify/icons-ic/round-home";
import tasks from "@iconify/icons-ic/round-dashboard";
import projects from "@iconify/icons-ic/round-group-work";
import graphs from "@iconify/icons-ic/round-insert-chart";
import settings from "@iconify/icons-ic/round-settings";
import onboarding from "@iconify/icons-ic/round-pending";

// local component
const Item = ({ icon, label, path, location, destination }) => (
	<Link
		to={destination}
		className={`${Style.item} ${path === location ? Style.active : ""}`}
	>
		<i className="icon">
			<Iconify icon={icon} width="100%" height="100%" />
		</i>
		<span className={`${Style.label}`}>{label}</span>
	</Link>
);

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
					<Item
						icon={home}
						label="Dashboard"
						path={""}
						location={location}
						destination={"/"}
					/>
					<Item
						icon={tasks}
						label="Tasks"
						path={"tasks"}
						location={location}
						destination={"/tasks"}
					/>
					<Item
						icon={projects}
						label="Projects"
						path={"projects"}
						location={location}
						destination={"/projects"}
					/>
					<Item
						icon={graphs}
						label="Graphs"
						path={"graphs"}
						location={location}
						destination={"/graphs"}
					/>
				</>
			)}

			{empty && (
				<Item
					icon={onboarding}
					label="Set-up"
					path={""}
					location={location}
					destination={"/"}
				/>
			)}

			{!empty && (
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
			)}
		</div>
	);
};
