const express = require('express');
const app = express();

app.use(express.json());

const books = [
    { id: 1, title: 'lemby1', author: 'Author 1', year: 2008, available: true },
    { id: 2, title: 'lemby2', author: 'Author 2', year: 2009, available: true },
    { id: 3, title: 'lemby3', author: 'Author 3', year: 2010, available: true },
    { id: 4, title: 'lemby4', author: 'Author 4', year: 2011, available: false },
    { id: 5, title: 'lemby5', author: 'Author 5', year: 2012, available: true }
];

let nextId = 6;

app.get('/books', (req, res) => {
    res.send(books);
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) {
        return res.status(404).send('Book not found');
    }
    res.send(book);
});

app.post('/books', (req, res) => {
    const { title, author, year } = req.body || {};
    if (!title || !author) {
        return res.status(400).send('Title and author are required');
    }

    const newBook = {
        id: nextId,
        title,
        author,
        year,
        available: true
    };
    nextId++;

    books.push(newBook);
    res.status(201).send(newBook);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);
    if (index === -1) {
        return res.status(404).send('Book not found');
    }

    const deletedBook = books.splice(index, 1)[0];
    res.status(200).send(deletedBook);
});

app.listen(5000, () => {
    console.log('listening on port 5000');
});

//function processIncomingRequest(req, res){
    // console.log("incoming");
    // console.log(req.url);
    // res.end("Welcome to the homepage");
    
    // if(req.url === '/')
    // {
    //     res.end("Welcome to the homepage");
        
    // }
    // else if( req.url === '/products')
    // {
    //     res.end("hi products");
    // }
    // else{
    //     res.end();
    // }

//}

