const keys = require("./secrets/keys");

const config = {
	endpoint: "https://fit2101.documents.azure.com:443/",
	key: keys.db,
	databaseId: "fit2101",
	containerId: "tasks",
	partitionKey: { kind: "Hash", paths: ["/category"] },
};

module.exports = config;
