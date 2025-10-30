module exports = (sequelize, DataTypes) => {
  const Item = sequelize.define('Item', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },{
        tableName: 'items',
        timestamps: true,
        creatdAt: 'created_at',
        updateAt: false
    });
    return Item;
};