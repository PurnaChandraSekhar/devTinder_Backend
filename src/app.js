import express from 'express';
const app = express();

app.use('/home', (req, res) => {
    // res.send("Hello from server!");
    res.status(200).send("Hello from server!");
})

app.use('/test', (req, res) => {
    res.send('testing of nodemon v2').status(200);
})

app.listen('3000', () => {
    console.log("Hello!");
});