module.exports = (sequelize, Sequelize) => {
  const Branch = sequelize.define("branch", {
    id_филиала: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    название: {
      type: Sequelize.STRING(120),
      allowNull: false
    },
    адрес: {
      type: Sequelize.STRING(250),
      allowNull: false
    },
    телефон: {
      type: Sequelize.STRING(20)
    }
  }, {
    tableName: "филиалы",
    timestamps: false
  });

  return Branch;
};