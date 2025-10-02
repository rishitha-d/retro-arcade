const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Game = sequelize.define('Game', {
  game_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  embedurl: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  thumbnail: {
    type: DataTypes.STRING(255)
  },
  tags: {
    type: DataTypes.STRING(255)
  }
}, {
  timestamps: false
});

module.exports = Game;