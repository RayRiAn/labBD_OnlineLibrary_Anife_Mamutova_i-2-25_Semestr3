module.exports = (sequelize, Sequelize) => {
  const BookCopy = sequelize.define("book_copy", {
    id_экземпляра: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_книги: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_филиала: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    инвентарный_номер: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    состояние: {
      type: Sequelize.STRING(40)
    },
    статус_доступности: {
      type: Sequelize.STRING(30),
      allowNull: false
    }
  }, {
    tableName: "экземпляры_фонда",
    timestamps: false
  });

  return BookCopy;
};