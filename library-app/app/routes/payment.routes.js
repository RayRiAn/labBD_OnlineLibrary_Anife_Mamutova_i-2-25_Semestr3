const crudRoutes = require("./crud");
const controller = require("../controllers/payment.controller");

module.exports = app => app.use("/api/payments", crudRoutes(controller, false));
