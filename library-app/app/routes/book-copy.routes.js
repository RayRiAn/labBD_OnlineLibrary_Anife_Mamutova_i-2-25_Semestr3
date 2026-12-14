const crudRoutes = require("./crud");
const controller = require("../controllers/book-copy.controller");

module.exports = app => app.use("/api/bookcopies", crudRoutes(controller, false));
