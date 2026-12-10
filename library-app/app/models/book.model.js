module.exports = (sequelize, Sequelize) => {
  const Book = sequelize.define("book", {
    id_книги: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_группы: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    название: {
      type: Sequelize.STRING(200),
      allowNull: false
    },
    ISBN: {
      type: Sequelize.STRING(20)
    },
    год_издания: {
      type: Sequelize.SMALLINT
    },
    издательство: {
      type: Sequelize.STRING(120)
    },
    формат: {
      type: Sequelize.STRING(20)
    },
    описание: {
      type: Sequelize.TEXT
    }
  }, {
    tableName: "книги",
    timestamps: false
  });

  return Book;
};