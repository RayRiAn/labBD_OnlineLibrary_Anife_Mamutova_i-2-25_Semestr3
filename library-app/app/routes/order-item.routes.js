const crudRoutes = require("./crud");
const controller = require("../controllers/order-item.controller");

module.exports = app => app.use("/api/orderitems", crudRoutes(controller, false));
