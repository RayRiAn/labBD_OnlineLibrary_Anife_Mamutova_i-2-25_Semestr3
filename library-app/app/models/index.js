const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  operatorsAliases: false,
  define: {underscored: true},

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.bookGroup = require("./book-group.model.js")(sequelize, Sequelize);
db.book = require("./book.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.author = require("./author.model.js")(sequelize, Sequelize);
db.bookAuthor = require("./book-author.model.js")(sequelize, Sequelize);
db.reader = require("./reader.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.orderStatus = require("./order-status.model.js")(sequelize, Sequelize);
db.order = require("./order.model.js")(sequelize, Sequelize);
db.orderItem = require("./order-item.model.js")(sequelize, Sequelize);
db.payment = require("./payment.model.js")(sequelize, Sequelize);
db.branch = require("./branch.model.js")(sequelize, Sequelize);
db.bookCopy = require("./book-copy.model.js")(sequelize, Sequelize);
db.bookCharacteristic = require("./book-characteristic.model.js")(sequelize, Sequelize);
db.bookIssue = require("./book-issue.model.js")(sequelize, Sequelize);

require("./references.model.js")(db);

module.exports = db;
