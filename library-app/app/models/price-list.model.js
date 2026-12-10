module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("price_list", {
    id_цены: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_книги: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    стоимость: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    тип_тарифа: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    дата_начала: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    дата_окончания: {
      type: Sequelize.DATEONLY,
      allowNull: true
    }
  }, {
    tableName: "список_цен",
    timestamps: false
  });

  return PriceList;
};