const crudRoutes = require("./crud");
const controller = require("../controllers/book-author.controller");

module.exports = app => app.use("/api/bookauthors", crudRoutes(controller, true));
