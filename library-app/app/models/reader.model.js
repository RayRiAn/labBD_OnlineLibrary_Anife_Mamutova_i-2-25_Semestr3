module.exports = (sequelize, Sequelize) => {
  const Reader = sequelize.define("reader", {
    id_читателя: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    фамилия: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    имя: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(120),
      allowNull: false,
      unique: true
    },
    телефон: {
      type: Sequelize.STRING(20)
    },
    дата_регистрации: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  }, {
    tableName: "читатели",
    timestamps: false
  });

  return Reader;
};