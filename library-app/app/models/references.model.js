module.exports = (db) => {

  // Связь группы книг с родительской группой
  db.bookGroup.belongsTo(db.bookGroup, {
    foreignKey: "id_родителя",
    as: "parent",
    onDelete: "SET NULL"
  });

  // Связь книги с группой книг
  db.book.belongsTo(db.bookGroup, {
    foreignKey: "id_группы",
    onDelete: "RESTRICT"
  });

  db.bookGroup.hasMany(db.book, {
    foreignKey: "id_группы",
    onDelete: "RESTRICT"
  });

    // Связь авторов с промежуточной таблицей
  db.bookAuthor.belongsTo(db.author, {
    foreignKey: "id_автора",
    onDelete: "CASCADE"
  });

  db.author.hasMany(db.bookAuthor, {
    foreignKey: "id_автора",
    onDelete: "CASCADE"
  });

  // Связь книг с промежуточной таблицей
  db.bookAuthor.belongsTo(db.book, {
    foreignKey: "id_книги",
    onDelete: "CASCADE"
  });

  db.book.hasMany(db.bookAuthor, {
    foreignKey: "id_книги",
    onDelete: "CASCADE"
  });

};