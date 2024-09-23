const express = require('express');

const debugRoute = require('debug')('route');

const router = express.Router();

/**
 * Différents controller utiles aux routes
 */
const mainController = require('../controllers/main');
const serverCacheController = require('../controllers/serverCache');
const memoizeController = require('../controllers/memoize');
const clientCacheController = require('../controllers/clientCache');

/**
 * Route permettant d'affiché la page d'appel de la route de test de cache client
 */
router.get('/', mainController.homePage);

/**
 * Debugger de route
 */
router.use((req, _, next) => {
    debugRoute(req.url);
    next();
});

/**
 * Route pour tester le cache de route
 */
router.get('/get', serverCacheController.get);
router.patch('/set/:id', serverCacheController.set);

/**
 * Route pour tester la memoïzation
 */
router.get('/memoize', memoizeController.memoize);

/**
 * Route pour tester le cache côté clientCache
 * Route appelé depuis la home de l'application via une requête Ajax
 * Car le cache-control n'est  pas pris en compte par chrome pour la ressource princpale.
 */
router.get('/cache-control', clientCacheController.cacheControl);

module.exports = router;
