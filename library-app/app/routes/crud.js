const {Router} = require("express");

module.exports = (controller, composite) => {
  const router = Router();
  const item = composite ? "/:key0/:key1" : "/:key0";
  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.delete("/", controller.deleteAll);
  router.get(item, controller.findOne);
  if (!composite) router.put(item, controller.update);
  router.delete(item, controller.delete);
  return router;
};
