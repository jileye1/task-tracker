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
		`gatsby-plugin-react-helmet`,
		{
			resolve: `gatsby-plugin-react-svg`,
			options: {
				rule: {
					include: /src(\/|\\)images/,
				},
			},
		},
		`gatsby-plugin-offline`,
	],
};
