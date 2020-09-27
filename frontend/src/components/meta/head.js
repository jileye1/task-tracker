import React from "react";
import { withPrefix } from "gatsby";
import { Helmet } from "react-helmet";

import meta from "../../config";

import { cacheDigest } from "../../../static/manifest.json";

export default () => {
	return (
		<div>
			<Helmet title={meta.title} defer={false}>
				<link
					href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&display=swap"
					rel="stylesheet"
				/>
				<script src={withPrefix("lib/dropdowns.js")} type="text/javascript" />

				<link
					rel="icon"
					href={`/favicon.svg?v=${cacheDigest}`}
					type="image/svg+xml"
				/>
				<link
					rel="icon"
					href={`/favicon-32x32.png?v=${cacheDigest}`}
					type="image/png"
				/>
				<link rel="manifest" href="/manifest.json" />
			</Helmet>
		</div>
	);
};
