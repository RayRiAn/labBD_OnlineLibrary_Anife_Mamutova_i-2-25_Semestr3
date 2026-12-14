const crudRoutes = require("./crud");
const controller = require("../controllers/price-list.controller");

module.exports = app => app.use("/api/pricelists", crudRoutes(controller, false));
