const crudRoutes = require("./crud");
const controller = require("../controllers/branch.controller");

module.exports = app => app.use("/api/branches", crudRoutes(controller, false));
