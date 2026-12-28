'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn("auth_sessions", "remember_me", {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
  });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn("auth_sessions", "remember_me");
  }
};
