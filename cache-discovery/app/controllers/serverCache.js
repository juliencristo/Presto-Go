const NodeCache = require('node-cache');

const cache = new NodeCache();
const debugData = require('debug')('data');
const debugCache = require('debug')('cache');

const entity = require('../services/entity');

const TTL = 20;

module.exports = {
    async get(_, res) {
        let data = cache.get('dataCached');
        if (!data) {
            debugData('Récupération');
            data = await entity.get();
            cache.set('dataCached', data, TTL);
            debugCache(`Stockage pendant ${TTL} secondes`);
        } else {
            debugCache('Récupération');
        }
        res.json({ data });
    },

    set(req, res) {
        entity.set(req.params.id, req.body);
        debugData('Mise à jour effectué');
        if (req.query.delete_cache) {
            cache.del('dataCached');
            debugCache('Suppression');
        }
        res.json({ success: true });
    },
};
