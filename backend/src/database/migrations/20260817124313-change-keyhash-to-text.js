"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn(
      "api_keys",
      "keyHash",
      {
        type: Sequelize.TEXT,
        allowNull: false,
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn(
      "api_keys",
      "keyHash",
      {
        type: Sequelize.STRING(255),
        allowNull: false,
      }
    );
  },
};