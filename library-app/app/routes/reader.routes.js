const crudRoutes = require("./crud");
const controller = require("../controllers/reader.controller");

module.exports = app => app.use("/api/readers", crudRoutes(controller, false));
