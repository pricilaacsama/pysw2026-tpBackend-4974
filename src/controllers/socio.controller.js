const Socio = require('../models/socio.model');
const { Op } = require('sequelize');
const socioCtrl = {};

//obtener todos los socios
socioCtrl.getSocios = async (req, res) => {
    /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Obtener todos los socios'
        #swagger.description = 'Retorna la lista completa de socios.'
        #swagger.responses[200] = {
            description: 'Lista de socios.',
            schema: { $ref: '#/definitions/Socio' }
        }
    */
    try {
        const socios = await Socio.findAll();
        res.json(socios);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener los socios.'
        })
    }
};


//crear un nuevo socio
socioCtrl.createSocio = async (req, res) => {
        /*
            #swagger.tags = ['Socios']
            #swagger.summary = 'Crear socio'
            #swagger.description = 'Registra un nuevo socio.'
            #swagger.consumes = ['application/json']

            #swagger.parameters['body'] = {
                in: 'body',
                description: 'Datos del socio.',
                required: true,
                schema: { $ref: '#/definitions/Socio' }
            }

            #swagger.responses[200] = {
                description: 'Socio creado correctamente.'
            }
        */
    try {
        await Socio.create(req.body);

        res.json({
            status: '1',
            msg: 'Socio guardado.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operacion'
        });
    }
};


//obtener socios activos
socioCtrl.getSociosActivos = async (req, res) => {
    /*
    #swagger.tags = ['Socios']
    #swagger.summary = 'Obtener socios activos'
    #swagger.description = 'Retorna únicamente los socios activos.'
    */
    try {
        const socios = await Socio.findAll({
            where: {
                activo: true
            }
        });
        res.json(socios);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener socios activos'
        });
    }
};


//editar un socio
socioCtrl.editSocio = async (req, res) => {
        /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Modificar socio'
        #swagger.description = 'Modifica un socio existente.'

        #swagger.parameters['id'] = {
            in: 'path',
            description: 'ID del socio',
            required: true,
            type: 'integer'
        }

        #swagger.parameters['body'] = {
            in: 'body',
            required: true,
            schema: { $ref: '#/definitions/Socio' }
        }
        */
    try {
        await Socio.update(req.body, {
            where: {
                id: req.body.id
            }
        });
        res.json({
            status: '1',
            msg: 'Socio actualizado.'
        });
    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'error procesando la operacion'
        });
    }

};



//eliminar un socio
socioCtrl.deleteSocio = async (req, res) => {
        /*
        #swagger.tags = ['Socios']
        #swagger.summary = 'Eliminar socio'
        #swagger.description = 'Elimina un socio.'

        #swagger.parameters['id'] = {
            in: 'path',
            required: true,
            type: 'integer'
        }
        */
    try {
        await Socio.destroy({
            where: {
                id: req.params.id
            }
        });
        res.json({
            status: '1',
            msg: 'Socio eliminado.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando la operacion.'
        });
    }

};


//obtener todos los socios
socioCtrl.buscarSocios = async (req, res) => {
    try {
        const socios = await Socio.findAll({
            where:{
                apellido:{
                    [Op.iLike]: `%${req.query.apellido}%`
                },
                activo: req.query.activo
            }
        });
        res.json(socios);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener los socios.'
        })
    }
};





module.exports = socioCtrl;