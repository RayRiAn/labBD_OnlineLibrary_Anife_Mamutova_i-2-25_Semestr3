module.exports = (sequelize, Sequelize) => {
  const BookIssue = sequelize.define("book_issue", {
    id_выдачи: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_позиции: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_экземпляра: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
    id_сотрудника: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    дата_выдачи: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    срок_возврата: {
      type: Sequelize.DATE,
      allowNull: false
    },
    дата_возврата: {
      type: Sequelize.DATE,
      allowNull: true
    },
    тип_доступа: {
      type: Sequelize.STRING(30),
      allowNull: false
    }
  }, {
    tableName: "выдача_цифровой_доступ",
    timestamps: false
  });

  return BookIssue;
};