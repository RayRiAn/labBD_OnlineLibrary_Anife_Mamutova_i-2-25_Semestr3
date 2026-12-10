module.exports = (sequelize, Sequelize) => {
  const BookAuthor = sequelize.define("book_author", {
    id_автора: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    id_книги: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    }
  }, {
    tableName: "авторы_книг",
    timestamps: false
  });

  return BookAuthor;
};