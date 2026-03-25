const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Note = sequelize.define("Note", {
  judul: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isi: {
    type: DataTypes.TEXT,
    allowNull: false,
  }
}, {
  tableName: 'notes',
  timestamps: true,
  createdAt: 'tanggal_dibuat', // Nah ini biar sesuai request dosen lu, ZHANGG!
  updatedAt: false // Dosen kaga minta, jadi kita matiin aje biar kaga menuhin DB
});

module.exports = Note;