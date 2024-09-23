module.exports = {
    homePage(_, res) {
        res.render('home', { baseURL: `http://localhost:${process.env.PORT}` });
    },
};
