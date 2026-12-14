const db = require("../models");
const crud = require("./crud");

module.exports = crud(db.bookGroup, "название");
