import React from "react";

import Container from "./container";

export default ({ title, subtitle, colour }) => (
	<div className={`hero is-${colour}`}>
		<div className="hero-body">
			<Container>
				<h1 className="title">{title}</h1>
				<h2 className="subtitle">{subtitle}</h2>
			</Container>
		</div>
	</div>
);
