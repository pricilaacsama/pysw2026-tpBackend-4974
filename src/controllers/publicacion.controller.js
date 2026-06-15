const Publicacion = require('./../../src/models/publicacion.model');
const Empleado = require('./../../src/models/empleado.model');

const { Op } = require('sequelize');

const publicacionCtrl = {};


//obtener todas las publicaciones incluido empleado
publicacionCtrl.getPublicaciones = async (req, res) => {
/*
#swagger.tags = ['Publicaciones']
#swagger.summary = 'Obtener publicaciones'
#swagger.description = 'Retorna todas las publicaciones junto con la información del empleado.'
*/
    try {
        const publicaciones = await Publicacion.findAll({
                    attributes:{
                    exclude:['empleadoId']
                },
                include:[{
                    model: Empleado,
                    as:'empleado'
                }]
            });
        res.json(publicaciones);

    } catch (error) {
        res.status(500).json({
            status:'0',
            msg:'Error al obtener publicaciones'
        });

    }

};

//crear una publicacion
publicacionCtrl.createPublicacion = async (req, res) => {
/*
#swagger.tags = ['Publicaciones']
#swagger.summary = 'Crear publicación'
#swagger.description = 'Registra una nueva publicación.'

#swagger.consumes = ['application/json']

#swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/Publicacion' }
}
*/
    try {
        await Publicacion.create(req.body);
        res.json({
            status:'1',
            msg:'Publicacion guardada'
        });
    } catch(error){
        res.status(400).json({
            status:'0',
            msg:'Error procesando operacion'
        });
    }
};


//eliminar una publicacion
publicacionCtrl.deletePublicacion = async (req, res) => {
/*
#swagger.tags = ['Publicaciones']
#swagger.summary = 'Eliminar publicación'
#swagger.description = 'Elimina una publicación.'

#swagger.parameters['id'] = {
    in: 'path',
    required: true,
    type: 'integer'
}
*/
    try {
        await Publicacion.destroy({
            where:{
                id:req.params.id
            }
        });
        res.json({
            status:'1',
            msg:'Publicación eliminada'
        });
    } catch (error) {
        res.status(400).json({
            status:'0',
            msg:'Error procesando operacion'
        });
    }
};


//editar una publicacion
publicacionCtrl.editPublicacion = async (req, res) => {
/*
#swagger.tags = ['Publicaciones']
#swagger.summary = 'Modificar publicación'
#swagger.description = 'Actualiza una publicación existente.'

#swagger.parameters['id'] = {
    in: 'path',
    required: true,
    type: 'integer'
}

#swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: { $ref: '#/definitions/Publicacion' }
}
*/
    try {
        await Publicacion.update(req.body, {
            where:{
                id:req.params.id
            }
        });
        res.json({
            status:'1',
            msg:'Publicacion actualizada'
        });
    } catch (error) {
        res.status(400).json({
            status:'0',
            msg:'Error procesando operacion'
        });
    }
};


//buscar publicacion por titulo y vigente
publicacionCtrl.buscarPublicaciones = async (req, res) => {
/*
#swagger.tags = ['Publicaciones']
#swagger.summary = 'Buscar publicaciones'
#swagger.description = 'Busca publicaciones por título parcial y estado vigente.'

#swagger.parameters['titulo'] = {
    in: 'query',
    description: 'Texto contenido en el título',
    required: true,
    type: 'string'
}

#swagger.parameters['vigente'] = {
    in: 'query',
    description: 'Estado de vigencia',
    required: true,
    type: 'boolean'
}
*/
    try {
        const publicaciones = await Publicacion.findAll({
            where:{
                titulo:{
                    [Op.iLike]: `%${req.query.titulo}%`
                },
                vigente:req.query.vigente
            },
            include:[{
                model: Empleado,
                as:'empleado'
            }]
        });
        res.json(publicaciones);
    } catch(error){
        res.status(500).json({
            message:'Error en la búsqueda',
            error:error.message
        });
    }
};


module.exports = publicacionCtrl;