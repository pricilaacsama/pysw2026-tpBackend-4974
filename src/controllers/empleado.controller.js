const Empleado = require('./../../src/models/empleado.model');

const empleadoCtrl = {};


//obtner todos los empleados
empleadoCtrl.getEmpleados = async (req, res) => {
/*
#swagger.tags = ['Empleados']
#swagger.summary = 'Obtener todos los empleados'
#swagger.description = 'Retorna todos los empleados.'
*/
    try {
        const empleados = await Empleado.findAll();
        res.json(empleados);
    } catch (error) {
        res.status(500).json({
            status:'0',
            msg:'Error al obtener empleados'
        });
    }

};



//obtener un empleado por id
empleadoCtrl.getEmpleado = async (req, res) => {
/*
#swagger.tags = ['Empleados']
#swagger.summary = 'Obtener un empleado'
#swagger.description = 'Retorna un empleado por ID.'

#swagger.parameters['id'] = {
    in: 'path',
    required: true,
    type: 'integer'
}
*/
    try {
        const empleado = await Empleado.findByPk(req.params.id);
        res.json(empleado);

    } catch (error) {
        res.status(500).json({
            status:'0',
            msg:'Error al obtener empleado'
        });
    }

};


//crear un empleado
empleadoCtrl.createEmpleado = async (req, res) => {
/*
#swagger.tags = ['Empleados']
#swagger.summary = 'Crear empleado'
#swagger.description = 'Registra un nuevo empleado.'

#swagger.consumes = ['application/json']

#swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/Empleado' }
}
*/
    try {
        await Empleado.create(req.body);
        res.json({
            status:'1',
            msg:'Empleado guardado'
        });

    } catch (error) {
        res.status(400).json({
            status:'0',
            msg:'Error procesando operación'
        });
    }

};


module.exports = empleadoCtrl;