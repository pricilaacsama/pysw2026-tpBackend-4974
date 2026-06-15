const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'TP Backend - Acsama Pricila 4974',
        description: 'API para Socios, Transacciones, Empleados y Publicaciones'
    },

    host: 'localhost:3000',
    basePath: '/',
    schemes: ['http'],

    tags: [
        {
            name: 'Socios',
            description: 'Operaciones sobre socios'
        },
        {
            name: 'Transacciones',
            description: 'Operaciones sobre transacciones'
        },
        {
            name: 'Empleados',
            description: 'Operaciones sobre empleados'
        },
        {
            name: 'Publicaciones',
            description: 'Operaciones sobre publicaciones'
        }
    ],

    definitions: {
        Socio: {
            nombre: 'Juan',
            apellido: 'Perez',
            foto: 'https://imagen.com/foto.jpg',
            dni: '12345678',
            numeroSocio: 100,
            activo: true
        },
        Transaccion: {
            idiomaOrigen: 'es',
            textoOrigen: 'Hola',
            idiomaDestino: 'en',
            textoDestino: 'Hello',
            emailCliente: 'cliente@gmail.com'
        },
        Empleado: {
            apellido: 'Perez',
            nombre: 'Juan',
            dni: '12345678',
            email: 'juan@gmail.com'
        },
        Publicacion: {
            titulo: 'Promoción',
            contenido: '20% OFF',
            imagenAsociada: 'base64...',
            fechaPublicacion: '15/06/2026',
            vigente: true,
            empleadoId: 1
        }
    }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./src/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);