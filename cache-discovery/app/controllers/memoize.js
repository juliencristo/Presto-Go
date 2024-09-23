const debugSum = require('debug')('makeSum');
const memoize = require('memoizee');

const sum = require('../services/sum');

const sumMemoized = memoize(sum);

module.exports = {
    async memoize(req, res) {
        // Ne sera rafraichi qu'on reboot du serveur, car la function a été memoizée au lancement de
        // celui-ci
        const sumMemoizedResult = sumMemoized(1, 2);
        debugSum('Server persistant: ', sumMemoizedResult);

        // Sera rafraichi à chaque requête
        const sumRequestMemoized = memoize(sum);

        const sumRequestMemoizedResult1 = sumRequestMemoized(1, 2);
        debugSum('Request persistant: ', sumRequestMemoizedResult1);

        const sumRequestMemoizedResult2 = sumRequestMemoized(2, 2);
        debugSum('Request persistant: ', sumRequestMemoizedResult2);

        const sumRequestMemoizedResult3 = sumRequestMemoized(1, 2);
        debugSum('Request persistant: ', sumRequestMemoizedResult3);

        res.json({
            sumMemoizedResult,
            sumRequestMemoizedResult1,
            sumRequestMemoizedResult2,
            sumRequestMemoizedResult3,
        });
    },
};
