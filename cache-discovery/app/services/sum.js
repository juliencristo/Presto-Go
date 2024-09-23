const debug = require('debug')('makeSum');

module.exports = (a, b) => {
    debug('calculate');
    return a + b;
};
