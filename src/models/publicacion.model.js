const { DataTypes } = require('sequelize');
const sequelize = require('./../../config/database');

const Empleado = require('./empleado.model');

const Publicacion = sequelize.define('Publicacion', {
titulo: {type: DataTypes.STRING, allowNull: false},
contenido: {type: DataTypes.STRING, allowNull: false},
imagenAsociada: {type: DataTypes.TEXT},
fechaPublicacion: {type: DataTypes.STRING},
vigente: {type: DataTypes.BOOLEAN, allowNull: false}
}, {
    tableName: 'publicaciones',
    timestamps: true
});

Empleado.hasMany(Publicacion, {
    as:'publicaciones',
    foreignKey:'empleadoId'
});

Publicacion.belongsTo(Empleado, {
    as:'empleado'
});

module.exports = Publicacion;