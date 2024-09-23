const path = require('path');
require('dotenv').config();
const express = require('express');
const debugServer = require('debug')('server');
const router = require('./app/routers');

const PORT = process.env.PORT ?? 3000;

const app = express();

app.set('view engine', 'pug');
app.set('views', path.resolve(__dirname, './app/views'));

app.use(express.static(path.resolve(__dirname, './assets')));
app.use(express.json());

app.use(router);

app.listen(PORT, () => {
    debugServer(`ready on http://localhost:${PORT}`);
});
