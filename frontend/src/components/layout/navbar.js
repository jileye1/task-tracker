import React from "react";

import navStyle from "../style/navbar.module.sass";

export default () => (
	<nav className="navbar">
		<div className="navbar-brand">
			<a className={`navbar-item ${navStyle.logo}`} href="/">
				Timesheet
			</a>
		</div>
		<div className="navbar-menu">
			<div className="navbar-start">
				<a className="navbar-item" href="/">
					Home
				</a>
			</div>
			<div className="navbar-end">
				<a className="navbar-item" href="/settings">
					Settings
				</a>
				<a className="navbar-item" href="/login">
					Login
				</a>
			</div>
		</div>
	</nav>
);
