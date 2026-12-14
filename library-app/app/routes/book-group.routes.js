const crudRoutes = require("./crud");
const controller = require("../controllers/book-group.controller");

module.exports = app => app.use("/api/bookgroups", crudRoutes(controller, false));
