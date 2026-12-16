const express = require('express');
const mustache = require('mustache-express')
const app = express();

app.engine('mustache', mustache());
app.set('view engine', 'mustache');
app.use(express.urlencoded({ extended: false }));

const router = require('./router.js');
app.use('/', router);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});