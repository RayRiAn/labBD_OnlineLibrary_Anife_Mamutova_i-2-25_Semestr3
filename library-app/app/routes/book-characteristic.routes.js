const crudRoutes = require("./crud");
const controller = require("../controllers/book-characteristic.controller");

module.exports = app => app.use("/api/bookcharacteristics", crudRoutes(controller, false));
