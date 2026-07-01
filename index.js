const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
const usersRouter = require('./routes/users');
const booksRouter = require('./routes/books');

app.get('/', (req, res) => {
    res.status(200).send({
        message: "Hello, welcome to the Library Management System!"
    });
});

app.use('/users', usersRouter);
app.use('/books', booksRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});