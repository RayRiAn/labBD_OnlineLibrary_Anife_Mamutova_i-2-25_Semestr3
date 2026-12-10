module.exports = (sequelize, Sequelize) => {
  const Author = sequelize.define("author", {
    id_автора: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    ФИО: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    страна: {
      type: Sequelize.STRING(100)
    },
    дата_рождения: {
      type: Sequelize.DATEONLY
    }
  }, {
    tableName: "авторы",
    timestamps: false
  });

  return Author;
};