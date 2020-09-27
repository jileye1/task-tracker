import React from "react";
import { withPrefix } from "gatsby";
import { Helmet } from "react-helmet";

import meta from "../../config";

export default () => {
	return (
		<div>
			<Helmet title={meta.title} defer={false}>
				<link
					href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&display=swap"
					rel="stylesheet"
				/>
				<script src={withPrefix("lib/dropdowns.js")} type="text/javascript" />
				{/* <script src={withPrefix("lib/login.js")} type="text/javascript" /> */}
			</Helmet>
		</div>
	);
};
