const db = require("../models");

module.exports = [
  {
    path: "bookgroupname",
    sql: 'SELECT t."название" FROM "группы_книг" t JOIN "книги" b ON b."id_группы" = t."id_группы" WHERE b."id_книги" = :bookId',
    nameOnly: true,
    single: true
  },
  {
    path: "bookgroup",
    sql: 'SELECT DISTINCT t.* FROM "группы_книг" t JOIN "книги" b ON b."id_группы" = t."id_группы" WHERE b."id_книги" = :bookId',
    model: db.bookGroup,
    single: true
  },
  {
    path: "authors",
    sql: 'SELECT DISTINCT t.* FROM "авторы" t JOIN "авторы_книг" a ON a."id_автора" = t."id_автора" WHERE a."id_книги" = :bookId',
    model: db.author
  },
  {
    path: "prices",
    sql: 'SELECT DISTINCT t.* FROM "список_цен" t WHERE t."id_книги" = :bookId',
    model: db.priceList
  },
  {
    path: "copies",
    sql: 'SELECT DISTINCT t.* FROM "экземпляры_фонда" t WHERE t."id_книги" = :bookId',
    model: db.bookCopy
  },
  {
    path: "characteristics",
    sql: 'SELECT DISTINCT t.* FROM "характеристики_книг" t WHERE t."id_книги" = :bookId',
    model: db.bookCharacteristic
  },
  {
    path: "branches",
    sql: 'SELECT DISTINCT t.* FROM "филиалы" t JOIN "экземпляры_фонда" c ON c."id_филиала" = t."id_филиала" WHERE c."id_книги" = :bookId',
    model: db.branch
  }
].map(({path, sql, model, nameOnly, single}) => ({
  path: `/:id/${path}`,
  async handle(req, res) {
    const id = Number(req.params.id);
    if (!/^\d+$/.test(req.params.id) || id < 1 || id > 2147483647) {
      return res.status(400).json({message: "Некорректный идентификатор книги."});
    }

    try {
      const replacements = {bookId: id};
      const options = {replacements, type: db.Sequelize.QueryTypes.SELECT};
      if (model) Object.assign(options, {model, mapToModel: true});
      const rows = await db.sequelize.query(sql, options);
      if (single) {
        if (!rows.length) return res.status(404).json({message: "Группа книги не найдена."});
        return res.json(nameOnly ? {название: rows[0].название} : rows[0]);
      }
      return res.json(rows);
    } catch {
      return res.status(500).json({message: "Не удалось выполнить запрос к базе данных."});
    }
  }
}));
