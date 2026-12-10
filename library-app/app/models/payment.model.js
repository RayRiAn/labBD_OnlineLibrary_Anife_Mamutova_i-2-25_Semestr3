module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    id_оплаты: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_заказа: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    сумма: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    дата_оплаты: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW,
      allowNull: false
    },
    способ_оплаты: {
      type: Sequelize.STRING(40),
      allowNull: false
    },
    номер_транзакции: {
      type: Sequelize.STRING(64)
    },
    статус: {
      type: Sequelize.STRING(30),
      allowNull: false
    }
  }, {
    tableName: "оплаты",
    timestamps: false
  });

  return Payment;
};