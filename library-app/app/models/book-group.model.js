module.exports = (sequelize, Sequelize) => {
  const BookGroup = sequelize.define("book_group", {
    id_группы: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    название: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    описание: {
      type: Sequelize.TEXT
    },
    id_родителя: {
      type: Sequelize.INTEGER,
      allowNull: true
    }
  }, {
    tableName: "группы_книг",
    timestamps: false
  });

  BookGroup.belongsTo(BookGroup, {
    foreignKey: "id_родителя",
    as: "parent",
    onDelete: "SET NULL"
  });

  return BookGroup;
};