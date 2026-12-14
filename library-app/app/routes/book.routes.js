const crudRoutes = require("./crud");
const controller = require("../controllers/book.controller");

module.exports = app => app.use("/api/books", crudRoutes(controller, false));
