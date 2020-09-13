# Back-end API server

This uses Azure Functions to implement a back-end server. This is used to help make the backend more modular and so we don't have to manage server instances, allowing for automatic scaling and management.

The API's endpoints (URLs) are in the form

    https://fit2101-api.azurewebsites.net/api/<folder in backend>

If you create a new folder with an `index.js` file, it will be added as a new API endpoint.

To work with Functions, read through the [Azure Functions documentation](https://docs.microsoft.com/en-us/azure/azure-functions/).
