//creamos el manejador de rutas
const express = require('express');
const router = express.Router();

//defino controlador para el manejo de CRUD
const socioCtrl = require('./../controllers/socio.controller');

//definimos las rutas para la gestion de socio
router.get('/buscar', socioCtrl.buscarSocios)
router.get('/', socioCtrl.getSocios);
router.post('/', socioCtrl.createSocio);
router.put('/', socioCtrl.editSocio);
router.delete('/:id', socioCtrl.deleteSocio);
router.get('/activos', socioCtrl.getSociosActivos);

module.exports = router;