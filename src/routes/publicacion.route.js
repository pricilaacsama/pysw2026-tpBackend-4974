const express = require('express');
const router = express.Router();

const publicacionCtrl = require('./../../src/controllers/publicacion.controller');

router.get('/buscar', publicacionCtrl.buscarPublicaciones);
router.get('/', publicacionCtrl.getPublicaciones);
router.post('/', publicacionCtrl.createPublicacion);
router.put('/:id', publicacionCtrl.editPublicacion);
router.delete('/:id', publicacionCtrl.deletePublicacion);

module.exports = router;