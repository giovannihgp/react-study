const express = require('express');
const listaController = require('../api/list/listaController');

module.exports = function (server) {
    const router = express.Router();
    server.use('/api', router);

    router.get('/listas', listaController.getAll);
    router.get('/listas/:id', listaController.getById);
    router.post('/listas', listaController.create);
    router.put('/listas/:id', listaController.update);
    router.delete('/listas/:id', listaController.delete);
}