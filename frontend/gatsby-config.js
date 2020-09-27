/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.org/docs/gatsby-config/
 */

const appName = "Timesheet";

module.exports = {
	/* Your site config here */
	siteMetadata: {
		title: appName,
	},
	plugins: [
		{
			resolve: `gatsby-plugin-sass`,
			options: {
				intendedSyntax: true,
			},
		},
		{
			resolve: `gatsby-plugin-manifest`,
			options: {
				name: appName,
				short_name: appName,
				start_url: `/`,
				background_color: `#222`,
				theme_color: `#b4a`,
				display: `standalone`,
				icon: `src/images/logo.svg`,
			},
		},
		`gatsby-plugin-react-helmet`,
		{
			resolve: `gatsby-plugin-react-svg`,
			options: {
				rule: {
					include: /src\/images/,
				},
			},
		},
	],
};
