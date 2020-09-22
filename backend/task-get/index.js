const CosmosClient = require("@azure/cosmos").CosmosClient;
const config = require("../config");

module.exports = async function (context, req) {
    context.log('JavaScript HTTP trigger function processed a request.');
    const { endpoint, key, databaseId, containerId } = config;
 //   const projectId = req.query.projectId;

    const client = new CosmosClient({ endpoint, key });

    const database = client.database(databaseId);
    const container = database.container(containerId);

    const querySpec = {
        query: "SELECT * from c"
    };
    const { resources: items } = await container.items
        .query(querySpec)
        .fetchAll();
    
        context.res = {
            body: items
        };
};