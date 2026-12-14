const crudRoutes = require("./crud");
const controller = require("../controllers/order-status.controller");

module.exports = app => app.use("/api/orderstatuses", crudRoutes(controller, false));
