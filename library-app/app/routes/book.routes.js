const crudRoutes = require("./crud");
const controller = require("../controllers/book.controller");
const queries = require("../controllers/book-queries.controller");

module.exports = app => {
  const router = crudRoutes(controller, false);
  for (const {path, handle} of queries) router.get(path, handle);
  app.use("/api/books", router);
};
