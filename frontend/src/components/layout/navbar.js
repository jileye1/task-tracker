import React from "react";

import navStyle from "../style/navbar.module.sass";
import Logo from "../../images/logoWhite.svg";

export default () => (
	<nav className={`navbar is-primary ${navStyle.barPosition}`}>
		<div className="navbar-brand">
			<div className={`navbar-item ${navStyle.logo}`}>
				<img src={Logo} alt="Logo"></img>
			</div>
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
