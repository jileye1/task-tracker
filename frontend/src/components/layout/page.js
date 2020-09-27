import React from "react";

import Head from "../meta/head";
import Sidebar from "../layout/sidebar";

import Style from "../style/page.module.sass";

export default ({ children, className }) => {
	return (
		<div className={`${className} ${Style.page}`}>
			<Head />
			<Sidebar></Sidebar>
			{children}
		</div>
	);
};
