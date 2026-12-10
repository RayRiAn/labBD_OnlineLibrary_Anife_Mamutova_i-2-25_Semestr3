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

};