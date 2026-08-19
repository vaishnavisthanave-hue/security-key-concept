'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.createTable("api_keys",{
     id:{
      type :Sequelize.INTEGER,
      allowNull: false,
      autoIncrement :true,
      primaryKey:true,
     },
     name:{
      type : Sequelize.STRING,
      allowNull:false,
     },
     keyhash:{
      type : Sequelize.STRING(255),
      allowNull:false,
     },
     active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal(
          "CURRENT_TIMESTAMP"
        )
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal(
          "CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"
        )
      }
   });
  },
  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("api_keys");
  }
};
