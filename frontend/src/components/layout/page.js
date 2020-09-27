import React from "react";

import Head from "../meta/head";
import Sidebar from "../layout/sidebar";

export default ({ children }) => {
	return (
		<>
			<Head />
			<Sidebar></Sidebar>
			{children}
		</>
	);
};
