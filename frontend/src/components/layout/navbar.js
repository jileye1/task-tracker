import React from "react";
import { graphql, StaticQuery } from "gatsby";

import navStyle from "../style/navbar.module.sass";

export default () => (
	<nav className="navbar">
		<div className="navbar-brand">
			<a className={`navbar-item ${navStyle.logo}`} href="/">
				<StaticQuery
					query={graphql`
						query TitleQuery {
							site {
								siteMetadata {
									title
								}
							}
						}
					`}
					render={(data) => <span>{data.site.siteMetadata.title}</span>}
				></StaticQuery>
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
