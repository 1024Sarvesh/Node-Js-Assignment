import express from 'express'
const app = express()

import {studentRoutes} from './routes/studentRoutes.js';
import { productRoutes } from './routes/ProductRoute.js';


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const myMiddleware = (req, res, next) => {
    console.log('Hello World');

    next();
};

app.use(myMiddleware);

const logger = (req, res, next) => {
    console.log(
        `${req.method} ${req.url}`
    );

    next();
};

app.use(logger);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/home', (req, res) => {
    res.send('Welcome to Home Page');
});

app.get('/about', (req, res) => {
    res.send('This is About Page');
});

app.get('/contact', (req, res) => {
    res.send('This is Contact Page');
});

app.get('/users', (req, res) => {
    res.send('Getting all users');
});

app.post('/users', (req, res) => {
    res.send('User created successfully');
});

app.put('/users/:id', (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} updated successfully`);
});

app.delete('/users/:id', (req, res) => {
    const id = req.params.id;

    res.send(`User ${id} deleted successfully`);
});

app.get('/student/:name', (req, res) => {
    res.send(`Welcome ${req.params.name}`);
});


app.get('/product/:id/:name', (req, res) => {
    const productId = req.params.id;
    const productName = req.params.name;

    res.json({
        id: productId,
        name: productName
    });
});
http://localhost:3000/search?name=Rahul&age=22

app.get('/search', (req, res) => {
    const name = req.query.name;
    const age = req.query.age;

    res.json({
        name: name,
        age: age
    });
});


app.get('/api/student', (req, res) => {
    res.json({
        id: 1,
        name: 'Rahul',
        course: 'Node.js',
        age: 22
    });
});


const TimeMiddleware = (req, res, next) => {
    req.requestTime = new Date().toISOString();

    next();
};

app.use(TimeMiddleware);

app.get('/time', (req, res) => {
    res.json({
        TimeMiddleware: req.TimeMiddleware
    });
});


const router = express.Router()
router.get('/', (req, res) => {
    res.send('All users');
});

router.get('/:id', (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});

app.listen("3000","127.0.0.1",()=>{
    console.log("server started on 3000 port")
    console.log("Hello World")
})