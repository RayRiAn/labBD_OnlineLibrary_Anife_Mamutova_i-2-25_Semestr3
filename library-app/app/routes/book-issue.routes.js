const crudRoutes = require("./crud");
const controller = require("../controllers/book-issue.controller");

module.exports = app => app.use("/api/bookissues", crudRoutes(controller, false));
