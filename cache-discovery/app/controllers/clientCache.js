module.exports = {
    cacheControl(_, res) {
        res.header('Cache-Control', 'public, max-age=10');
        const random = Math.random();
        res.json({ random });
    },
};
