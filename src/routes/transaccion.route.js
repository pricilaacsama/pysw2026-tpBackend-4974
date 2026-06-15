const transaccionCtrl = require('./../../src/controllers/transaccion.controller');

const express = require('express');
const router = express.Router();

router.get('/', transaccionCtrl.getTransacciones);
router.post('/', transaccionCtrl.createTransaccion);
router.get('/cliente/:email', transaccionCtrl.getTransaccionesPorEmail);
router.get('/idiomas/:origen/:destino', transaccionCtrl.getTransaccionesPorIdiomas);

module.exports = router;