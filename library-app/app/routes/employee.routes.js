const crudRoutes = require("./crud");
const controller = require("../controllers/employee.controller");

module.exports = app => app.use("/api/employees", crudRoutes(controller, false));
