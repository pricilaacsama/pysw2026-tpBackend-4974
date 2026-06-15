const Transaccion = require('./../../src/models/transaccion.model');

const transaccionCtrl = {};


//obtener todas las transacciones
transaccionCtrl.getTransacciones = async (req, res) => {
/*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Obtener todas las transacciones'
    #swagger.description = 'Retorna todas las transacciones registradas.'
*/
    try {
        const transacciones = await Transaccion.findAll();
        res.json(transacciones);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener las transacciones'
        });

    }

};


//crear una transaccion
transaccionCtrl.createTransaccion = async (req, res) => {
/*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Registrar transacción'
    #swagger.description = 'Crea una nueva transacción.'

    #swagger.consumes = ['application/json']

    #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: { $ref: '#/definitions/Transaccion' }
    }
*/
    try {
        await Transaccion.create(req.body);

        res.json({
            status: '1',
            msg: 'Transacción guardada.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operación.'
        });

    }

};



//obtener transaccion por email
transaccionCtrl.getTransaccionesPorEmail = async (req, res) => {
/*
    #swagger.tags = ['Transacciones']
    #swagger.summary = 'Histórico de transacciones por cliente'
    #swagger.description = 'Obtiene las transacciones de un cliente mediante email.'

    #swagger.parameters['email'] = {
        in: 'path',
        description: 'Email del cliente',
        required: true,
        type: 'string'
    }
*/
    try {
        const transacciones = await Transaccion.findAll({
            where: {
                emailCliente: req.params.email
            }
        });

        res.json(transacciones);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener las transacciones.'
        });
    }

};


//obtener por idioma origen y destino (PARAMS)
transaccionCtrl.getTransaccionesPorIdiomas = async (req, res) => {
/*
#swagger.tags = ['Transacciones']
#swagger.summary = 'Buscar transacciones por idiomas'
#swagger.description = 'Obtiene transacciones filtradas por idioma origen y destino.'

#swagger.parameters['origen'] = {
    in: 'path',
    required: true,
    type: 'string'
}

#swagger.parameters['destino'] = {
    in: 'path',
    required: true,
    type: 'string'
}
*/
    try {
        const transacciones = await Transaccion.findAll({
            where: {
                idiomaOrigen: req.params.origen,
                idiomaDestino: req.params.destino
            }
        });
        res.json(transacciones);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener las transacciones.'
        });
    }

};

module.exports = transaccionCtrl;