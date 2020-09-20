import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { Helmet } from "react-helmet";

export default () => {
	const data = useStaticQuery(graphql`
		query {
			site {
				siteMetadata {
					title
				}
			}
		}
	`);

	return (
		<div>
			<Helmet title={data.site.siteMetadata.title} defer={false}>
				<link
					href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&display=swap"
					rel="stylesheet"
				/>
				<script src="https://code.iconify.design/1/1.0.7/iconify.min.js"></script>
			</Helmet>
		</div>
	);
};
