# Front-end web app

This is the front-end for our project.

This is a static website created using [Gatsby](https://www.gatsbyjs.com) that is automatically deployed to an Azure App Service.

## Getting started

First, run `npm i -g gatsby-cli` and restart your terminal to get the Gatsby CLI working.

Then, change to the `frontend` directory and run `npm install` (or `npm i` as a shortcut).

You can now run `gatsby develop` to start a live-reloading instance of the web app. Check your terminal for the link the Gatsby development server provides.

## Building

To build static assets, run `gatsby build`. This will generate a full, browser-ready static website in the `public` folder. Deploy this to a web server.

### Automatic builds

Azure DevOps will build and deploy the latest `frontend` files at 9pm AEST every day. You are still free to deploy manually at any time.

### Manually deploying to Azure

You have two options for accessing the Azure infrastructure:

1. Use the Visual Studio Code extension **Azure App Service**
   - This requires logging in to Azure through VS Code
   - You will be able to right-click the `public` folder and upload directly to the server
2. Use the [Azure CLI](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli?view=azure-cli-latest)
   - You will have to login (`az login`)
   - Deployment is done by running `az webapp up --resource-group fit2101 --name fit2101 --html` inside the `public` directory. (If you are not in the public directory you **will** break the public website!)

#### API keys

If you decide to deploy yourself, you **must** provision yourself an API key from the functions app dashboard in the Azure portal and set an environment variable for it to be read.

1. Go to the portal, find `fit2101-api`, click on it, and navigate to Functions > App keys.
2. Make a new host key.
3. Save the host key in an environment variable called `TIMESHEET_API_KEY`. If you don't know how to set an environment variable, look up a guide on how to do so for your OS.

## Code structure

All important code is in the `src` folder, structured as such:

- **auth**: code for managing authentication.
- **components**: snippets of JS/HTML/Sass used to build up the website piece-by-piece.
  - **layout**: components critical to laying out the website
  - **style**: specific style sheets for components - they'll have matching names before the `.module.sass` extension
    - Note: we're using Sass to make things a little easier to write & because it lets us interface with Bulma's styles better
  - **tasks**: components just related to displaying tasks
  - more to come...
  - **pages**: components that contain the content for a given page
- **images**: the logo as a series of SVGs
- **pages**: actual pages you can reach, for example:
  - `index.js` can be reached at `fit2101.azurewebsites.net`
  - `login.js` can be reached at `fit2101.azurewebsites.net/login`
  - These are all basic wrappers that import and insert the actual content inside **components/pages**.
