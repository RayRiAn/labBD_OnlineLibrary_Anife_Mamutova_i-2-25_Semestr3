module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("order_item", {
    id_позиции: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_заказа: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_цены: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    количество: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1
      }
    },
    цена_на_момент_заказа: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    }
  }, {
    tableName: "состав_заказа",
    timestamps: false
  });

  return OrderItem;
};