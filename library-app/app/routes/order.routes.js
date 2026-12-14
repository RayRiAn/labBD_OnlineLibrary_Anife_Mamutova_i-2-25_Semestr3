const crudRoutes = require("./crud");
const controller = require("../controllers/order.controller");

module.exports = app => app.use("/api/orders", crudRoutes(controller, false));
