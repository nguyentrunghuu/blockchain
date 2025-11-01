// src/models/index.js
const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

const db = {};
db.sequelize = sequelize;

// 1) Định nghĩa TẤT CẢ models trước
db.User = require('./User')(sequelize, DataTypes);
db.Document = require('./Document')(sequelize, DataTypes);
// Nếu có thêm:
// db.DocumentVersion = require('./DocumentVersion')(sequelize, DataTypes);
// db.Share = require('./Share')(sequelize, DataTypes);

// 2) GÁN QUAN HỆ sau khi mọi model đã được tạo
// Document belongsTo User (owner)
db.Document.belongsTo(db.User, { as: 'owner', foreignKey: 'owner_id' });
db.User.hasMany(db.Document, { as: 'documents', foreignKey: 'owner_id' });

// Nếu có version/share, gán ở đây, ví dụ:
// db.DocumentVersion.belongsTo(db.Document, { as: 'document', foreignKey: 'document_id' });
// db.Document.hasMany(db.DocumentVersion, { as: 'versions', foreignKey: 'document_id' });

module.exports = db;
