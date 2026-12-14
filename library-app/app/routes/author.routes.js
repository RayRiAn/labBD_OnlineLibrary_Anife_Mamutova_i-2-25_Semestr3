const crudRoutes = require("./crud");
const controller = require("../controllers/author.controller");

module.exports = app => app.use("/api/authors", crudRoutes(controller, false));
