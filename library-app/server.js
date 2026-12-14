require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to library-app application." });
});

require("./app/routes/book-group.routes")(app);
require("./app/routes/book.routes")(app);
require("./app/routes/price-list.routes")(app);
require("./app/routes/author.routes")(app);
require("./app/routes/book-author.routes")(app);
require("./app/routes/reader.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/order-status.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/order-item.routes")(app);
require("./app/routes/payment.routes")(app);
require("./app/routes/branch.routes")(app);
require("./app/routes/book-copy.routes")(app);
require("./app/routes/book-characteristic.routes")(app);
require("./app/routes/book-issue.routes")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});