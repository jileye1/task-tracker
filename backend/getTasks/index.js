import { CosmosClient } from "@azure/cosmos";
const config = require("../config");

const httpTrigger = async function(context, req) {
  try {
    const { endpoint, key, databaseId, containerId } = config;

    const client = new CosmosClient({ endpoint, key });

    const database = client.database(databaseId);
    const container = database.container(containerId);

    let iterator = container.items.readAll();
    let { resources } = await iterator.fetchAll();

    context.res = {

      body: resources

    };

  } catch (err) {
    context.res = {
      status: 404,
      body: err.message
    };
  }
};

export default httpTrigger;