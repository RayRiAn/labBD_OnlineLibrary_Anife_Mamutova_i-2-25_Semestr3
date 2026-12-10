module.exports = (sequelize, Sequelize) => {
  const BookCharacteristic = sequelize.define("book_characteristic", {
    id_характеристики: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_книги: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    название_параметра: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    значение: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    единица_измерения: {
      type: Sequelize.STRING(30)
    }
  }, {
    tableName: "характеристики_книг",
    timestamps: false
  });

  return BookCharacteristic;
};