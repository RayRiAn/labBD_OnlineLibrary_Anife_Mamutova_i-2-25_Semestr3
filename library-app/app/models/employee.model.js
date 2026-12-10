module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    id_сотрудника: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    ФИО: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    должность: {
      type: Sequelize.STRING(60),
      allowNull: false
    },
    телефон: {
      type: Sequelize.STRING(20)
    },
    email: {
      type: Sequelize.STRING(120)
    }
  }, {
    tableName: "сотрудники",
    timestamps: false
  });

  return Employee;
};