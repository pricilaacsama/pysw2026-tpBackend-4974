const express = require('express');
const router = express.Router();

const empleadoCtrl = require('./../../src/controllers/empleado.controller');

router.get('/', empleadoCtrl.getEmpleados);
router.get('/:id', empleadoCtrl.getEmpleado);
router.post('/', empleadoCtrl.createEmpleado);

module.exports = router;