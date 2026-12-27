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
        type: Sequelize.STRING(80),
        allowNull:false,
        unieuq:true
      },
      password_hash:{
        type:Sequelize.STRING(255),
        allowNull:false
      },
      created_at:{
        type:Sequelize.DATE
      },
      updated_at:{
        type:Sequelize.DATE
      }
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
