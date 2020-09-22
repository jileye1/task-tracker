import { CosmosClient } from "@azure/cosmos";
const config = require("../config");

const httpTrigger = async function(context, req) {
  try {
    const { endpoint, key, databaseId, containerId } = config;

    const client = new CosmosClient({ endpoint, key });

    const database = client.database(databaseId);
    const container = database.container(containerId);

    const newTask = req.body;

    let { resource } = await container.items.create(newTask);

    context.res = {

      body: resource

    };

  } catch (err) {
    context.res = {
      status: 404,
      body: err.message
    };
  }
};

export default httpTrigger;