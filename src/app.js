import express from 'express';
const app = express();


// app.use('/', (req, res) => {. // Matches all HTTP methods. use app.get(), post() or other http methods. 
//     // res.send("Hello from server!");
//     res.status(200).send("Home");
// })

app.get('/user', (req, res) => {
    // query params can be retreived by req.query.
    res.status(200).send({firstName: 'chandra', lastName: 'sekhar'})
});

//example for dynamic param
app.post('/user/:id', (req, res) => {
    // const param = req.query.userId;
    console.log(req.params);
    res.status(200).send({response: 'Data has been updated for'});
});


app.delete('/user', (req, res) => {
    res.status(200).send({response: 'Data has been deleted'});
});

app.use('/user', (req, res) => {
    if (req.method == 'PUT') {
        res.status(200).send({response: 'Data has been updated by PUT method'});
    }
});


app.listen('3000', () => {
    console.log("Hello!");
});