const swaggerjsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mini project test Swagger",
      version: "1.0.0",
      description: "API CRUD pour avec stockage JSON",
    },
  },
  apis: [__dirname + "/server.js"],
};

const swaggerSpec = swaggerjsdoc(options);
module.exports = swaggerSpec;
