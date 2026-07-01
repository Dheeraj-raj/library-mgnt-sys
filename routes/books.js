const express = require('express');

const {books} = require('../data/books.json');
const {users} = require('../data/users.json');
const router = express.Router();

/**
 * route: /books
 * description: Get all books
 * method: GET  
 */
router.get('/', (req, res) => {
    res.status(200).json({
        //return all books
        success: true,
        data: books
    });
});

router.get('/:id', (req, res) => {
    const {id} = req.params;
    const book = books.find((each) => each.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
});

router.post('/', (req, res) => {
    const {id, name, author} = req.body;

    if (!id || !name || !author) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields'
        });
    }

    const book = books.find((each) => each.id === id);
    if (book) {
        return res.status(400).json({
            success: false,
            message: 'Book already exists'
        });
    }

    books.push({id, name, author});

    res.status(201).json({
        success: true,
        message: 'Book added successfully',
        data: {id, name, author}
    });
});

router.put('/:id', (req, res) => {
    const {id} = req.params;
    const data = req.body;

    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }
    
    const updatedBook = books.map((each) => {
        return each.id === id ? {...each, ...data} : each;
    });
    // const updatedBook = {...book, ...data};
    // const index = books.findIndex((each) => each.id === id);
    // books[index] = updatedBook;

    res.status(200).json({
        success: true,
        message: 'Book updated successfully',
        data: updatedBook
    });
});

router.delete('/:id', (req, res) => {
    const {id} = req.params;

    const book = books.find((each) => each.id === id);
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Book not found for id: ${id}`
        });
    }

    const updatedBooks = books.filter((each) => each.id !== id);
    //books.splice(books.findIndex((each) => each.id === id), 1);

    res.status(200).json({
        success: true,
        message: 'Book deleted successfully',
        data: updatedBooks
    });
});

/**
 * route: /books/issued/forusers
 * method: GET
 * description: get all issued books
 * access: public
 * parameters: none
 */
router.get('/issued/forusers', (req, res) => {
    //const issuedBooks = books.filter((each) => each.issued); //if we have issued field in book object then we can use this approach to get all issued books

    const usersWithIssuedBooks = users.filter((each) =>  each.issuedbook); //get all users who have issued books

    const issuedbooks = [];
    usersWithIssuedBooks.forEach((each) => {
        const book = books.find((book) => book.id === each.issuedbook);//YAAR CAMALCASE YA KOI EK CASE USE KRA KR NAA!!!

        if(book) {//
            book.issuedby = each.name;
            book.issueddate = each.issueddate;

            issuedbooks.push(book);
        }
    });

    if(issuedbooks.length === 0) { //
        return res.status(404).json({
            success: false,
            message: 'No books are issued currently'
        });
    }

    res.status(200).json({
        success: true,
        data: issuedbooks
    });
});

module.exports = router;