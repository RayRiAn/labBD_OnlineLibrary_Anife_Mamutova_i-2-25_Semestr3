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

  // Each price belongs to a book.
  db.priceList.belongsTo(db.book, {
    foreignKey: "id_книги",
    onDelete: "RESTRICT"
  });

  db.book.hasMany(db.priceList, {
    foreignKey: "id_книги",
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

    // Связь заказа с читателем
  db.order.belongsTo(db.reader, {
    foreignKey: "id_читателя",
    onDelete: "RESTRICT"
  });

  db.reader.hasMany(db.order, {
    foreignKey: "id_читателя",
    onDelete: "RESTRICT"
  });

  // Связь заказа с сотрудником
  db.order.belongsTo(db.employee, {
    foreignKey: "id_сотрудника",
    onDelete: "SET NULL"
  });

  db.employee.hasMany(db.order, {
    foreignKey: "id_сотрудника",
    onDelete: "SET NULL"
  });

  // Связь заказа со статусом
  db.order.belongsTo(db.orderStatus, {
    foreignKey: "id_статуса",
    onDelete: "RESTRICT"
  });

  db.orderStatus.hasMany(db.order, {
    foreignKey: "id_статуса",
    onDelete: "RESTRICT"
  });

  // Связь состава заказа с заказом
  db.orderItem.belongsTo(db.order, {
    foreignKey: "id_заказа",
    onDelete: "CASCADE"
  });

  db.order.hasMany(db.orderItem, {
    foreignKey: "id_заказа",
    onDelete: "CASCADE"
  });

  // Связь состава заказа со списком цен
  db.orderItem.belongsTo(db.priceList, {
    foreignKey: "id_цены",
    onDelete: "RESTRICT"
  });

  db.priceList.hasMany(db.orderItem, {
    foreignKey: "id_цены",
    onDelete: "RESTRICT"
  });

  // Связь оплаты с заказом
  db.payment.belongsTo(db.order, {
    foreignKey: "id_заказа",
    onDelete: "RESTRICT"
  });

  db.order.hasMany(db.payment, {
    foreignKey: "id_заказа",
    onDelete: "RESTRICT"
  });

    // Связь экземпляра фонда с книгой
  db.bookCopy.belongsTo(db.book, {
    foreignKey: "id_книги",
    onDelete: "RESTRICT"
  });

  db.book.hasMany(db.bookCopy, {
    foreignKey: "id_книги",
    onDelete: "RESTRICT"
  });

  // Связь экземпляра фонда с филиалом
  db.bookCopy.belongsTo(db.branch, {
    foreignKey: "id_филиала",
    onDelete: "RESTRICT"
  });

  db.branch.hasMany(db.bookCopy, {
    foreignKey: "id_филиала",
    onDelete: "RESTRICT"
  });

  // Связь характеристики с книгой
  db.bookCharacteristic.belongsTo(db.book, {
    foreignKey: "id_книги",
    onDelete: "CASCADE"
  });

  db.book.hasMany(db.bookCharacteristic, {
    foreignKey: "id_книги",
    onDelete: "CASCADE"
  });

  // Связь выдачи с позицией заказа
  db.bookIssue.belongsTo(db.orderItem, {
    foreignKey: "id_позиции",
    onDelete: "RESTRICT"
  });

  db.orderItem.hasMany(db.bookIssue, {
    foreignKey: "id_позиции",
    onDelete: "RESTRICT"
  });

  // Связь выдачи с экземпляром фонда
  db.bookIssue.belongsTo(db.bookCopy, {
    foreignKey: "id_экземпляра",
    onDelete: "RESTRICT"
  });

  db.bookCopy.hasMany(db.bookIssue, {
    foreignKey: "id_экземпляра",
    onDelete: "RESTRICT"
  });

  // Связь выдачи с сотрудником
  db.bookIssue.belongsTo(db.employee, {
    foreignKey: "id_сотрудника",
    onDelete: "RESTRICT"
  });

  db.employee.hasMany(db.bookIssue, {
    foreignKey: "id_сотрудника",
    onDelete: "RESTRICT"
  });
  
};