module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    id_заказа: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_читателя: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_сотрудника: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
    id_статуса: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    дата_бронирования: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW,
      allowNull: false
    },
    срок_получения: {
      type: Sequelize.DATE
    }
  }, {
    tableName: "заказы",
    timestamps: false
  });

  return Order;
};