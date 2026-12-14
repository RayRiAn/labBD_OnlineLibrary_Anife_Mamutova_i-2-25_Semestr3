const {Sequelize} = require("../models");

module.exports = (model, filter) => {
  function handle(action) {
    return async (req, res, next) => {
      try {
        await action(req, res);
      } catch (error) {
        if (error instanceof Sequelize.ForeignKeyConstraintError ||
            error instanceof Sequelize.UniqueConstraintError) {
          return res.status(409).json({message: "Нарушено ограничение целостности."});
        }
        if (error instanceof Sequelize.ValidationError || error.status === 400 ||
            ["22P02", "22001", "22003", "22007", "22008", "23502", "23514"].includes(error.parent?.code)) {
          return res.status(400).json({message: "Некорректные данные."});
        }
        next(error);
      }
    };
  }

  function invalid() {
    throw Object.assign(new Error("Некорректные данные."), {status: 400});
  }

  function input(body, updating) {
    if (!body || typeof body !== "object" || Array.isArray(body) ||
        !Object.keys(body).length) invalid();
    for (const [name, value] of Object.entries(body)) {
      if (!Object.hasOwn(model.rawAttributes, name)) invalid();
      const attribute = model.rawAttributes[name];
      if (attribute.autoIncrement || (updating && attribute.primaryKey) ||
          (attribute.allowNull === false && value === null) ||
          (typeof value === "string" && !value.trim() && attribute.allowNull === false)) invalid();
    }
    return body;
  }

  function key(req) {
    return Object.fromEntries(model.primaryKeyAttributes.map((name, index) => {
      const value = req.params["key" + index];
      if (!/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) invalid();
      return [name, Number(value)];
    }));
  }

  function missing(res) {
    res.status(404).json({message: "Запись не найдена."});
  }

  return {
    create: handle(async (req, res) => {
      res.status(201).json(await model.create(input(req.body, false)));
    }),
    findAll: handle(async (req, res) => {
      const where = {};
      if (filter && req.query[filter] !== undefined) {
        const value = req.query[filter];
        if (typeof value !== "string" || !value.trim()) invalid();
        const literal = value.trim().replace(/[\\%_]/g, character => "\\" + character);
        where[filter] = {[Sequelize.Op.iLike]: "%" + literal + "%"};
      }
      res.json(await model.findAll({where, order: model.primaryKeyAttributes.map(name => [name, "ASC"])}));
    }),
    findOne: handle(async (req, res) => {
      const record = await model.findOne({where: key(req)});
      return record ? res.json(record) : missing(res);
    }),
    update: handle(async (req, res) => {
      const [count, records] = await model.update(input(req.body, true), {
        where: key(req),
        returning: true
      });
      return count ? res.json(records[0]) : missing(res);
    }),
    delete: handle(async (req, res) => {
      const count = await model.destroy({where: key(req)});
      return count ? res.status(204).end() : missing(res);
    }),
    deleteAll: handle(async (req, res) => {
      if (process.env.NODE_ENV !== "test" ||
          model.sequelize.config.database !== "library_db_test") {
        return res.status(403).json({message: "Массовое удаление доступно только в тестовой базе."});
      }
      res.json({deleted: await model.destroy({where: {}})});
    })
  };
};
