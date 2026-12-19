import express from 'express';
import {authMiddleware} from './middlewares/authMiddleware.js';
import {connectDB} from './configs/database.js'
import { UserModel } from './models/user.js';

const app = express();

app.use(express.json());

app.use('/signup', async ( req, res, next) => {
    console.log('inside signup route', req.body);
    try {
        let user = new UserModel({...req.body});

        await user.save();
        // throw new Error('Error in DB'); // intentional error
        console.log('db saved');
        res.send('User added successfully!');
    } catch (error) {
        console.log('error...')
        next(error);
    }
});

app.use((err, req, res, next) => {
    console.log('logging error', err);
    res.status(500).send({ message: err.message });
}) 

connectDB()
.then(() => {
 console.log('DB Connection established!');
 app.listen('3000', () => {
    console.log("Server listening on PORT 3000!");
});
})
.catch(err => {
    console.log('connection to DB failed');
});

