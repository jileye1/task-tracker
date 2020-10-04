import { CosmosClient } from "@azure/cosmos";
const config = require("../config");

module.exports = async function (context, req) {
    try{
        const client = new CosmosClient(process.env.CONNECTION_STRING);
    
        const database = client.database("fit2101");
        const container = database.container("tasks");
    
        const task = req.body;
        const { id, edited } = task;
    
        let { resource } = await container.item(id, edited).replace(task);
    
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
