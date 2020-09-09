# Front-end web app

This is the front-end for our project.

This is a static website created using [Gatsby](https://www.gatsbyjs.com) that is automatically deployed to an Azure App Service.

## Getting started

First, run `npm i -g gatsby-cli` and restart your terminal to get the Gatsby CLI working.

Then, change to the `frontend` directory and run `npm install` (or `npm i` as a shortcut).

You can now run `gatsby develop` to start a live-reloading instance of the web app. Check your terminal for the link the Gatsby development server provides.

## Building

To build static assets, run `gatsby build`. This will generate a full, browser-ready static website in the `public` folder. Deploy this to a web server.

## Code structure

All important code is in the `src` folder, structured as such:

- **components**: snippets of JS/HTML/Sass used to build up the website piece-by-piece.
  - **layout**: components critical to laying out the website
  - **style**: specific style sheets for components - they'll have matching names before the `.module.sass` extension
    - Note: we're using Sass to make things a little easier to write & because it lets us interface with Bulma's styles better
  - **tasks**: components just related to displaying tasks
  - more to come...
- **pages**: actual pages you can reach, for example:
  - `index.js` can be reached at `example.com`
  - `login.js` can be reached at `example.com/login`
