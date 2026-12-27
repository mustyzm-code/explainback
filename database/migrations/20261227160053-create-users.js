'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      id:{
        type:Sequelize.UUID,
        allowNull:false,
        primaryKey:true
      },
      full_name:{
        type:Sequelize.STRING(80),
        allowNull:false
      },
      email:{
        type: Sequelize.STRING(254),
        allowNull:false,
        unique:true
      },
      password_hash:{
        type:Sequelize.STRING(255),
        allowNull:false
      },
      created_at:{
        type:Sequelize.DATE,
        allowNull: false
      },
      updated_at:{
        type:Sequelize.DATE,
        allowNull:false
      }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("users");
  }
};
