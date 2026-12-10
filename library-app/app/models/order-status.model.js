module.exports = (sequelize, Sequelize) => {
  const OrderStatus = sequelize.define("order_status", {
    id_статуса: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    название: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    описание: {
      type: Sequelize.TEXT
    }
  }, {
    tableName: "статусы_заказа",
    timestamps: false
  });

  return OrderStatus;
};