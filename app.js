const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const morgan = require('morgan');
const app = express();
const port = 3000;

//gunakan ejs
app.set('view engine', 'ejs');

//third-party middleware
app.use(expressLayouts);
app.use(morgan('dev'));

//built-in middleware
app.use(express.static('public'));

//application level middleware
app.use((req, res, next) => {
    console.log('Time: ', Date.now());
    next();
});

// app.use((req, res, next) => {
//     console.log('ini middleware ke-2');
//     next();
// });

app.get('/', (req, res) => {
    // res.sendFile('./index.html', { root: __dirname });
    const mahasiswa = [
        {
            nama: 'sandhika',
            email: 'sandhika@gmai.com',
        },
        {
            nama: 'doddy',
            email: 'doddy@gmai.com',
        },
        {
            nama: 'erik',
            email: 'erik@gmai.com',
        },
    ];
    res.render('index', {
        nama: 'sandhika',
        title: 'halaman home',
        mahasiswa,
        layout: 'layouts/main-layout',
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        layout: 'layouts/main-layout',
        title: 'halaman about'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        layout: 'layouts/main-layout',
        title: 'halaman contact'
    });
});

app.get('/product/:id', (req, res) => {
    res.send(`product id : ${req.params.id} <br> category ${req.query.category}`);
});

//akan selalu dijalankan utk request apapun
//utk menangani halaman yg tdk ada
app.use('/', (req, res) => {
    res.status(404);
    res.send('<h1>404</h1>');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});