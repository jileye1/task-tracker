import { CosmosClient } from "@azure/cosmos";
const config = require("../config");

module.exports = async function (context, req) {
    context.log('Trigger remove task request.');

    const id = req.params.id;

    const result = await container.item(id).delete();

    context.res = {
      body: result.resource
    };
}