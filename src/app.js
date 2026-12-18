import express from 'express';
import {authMiddleware} from './middlewares/authMiddleware.js';
import {connectDB} from './configs/database.js'
import { UserModel } from './models/user.js';


const app = express();

app.use('/signup', async (req, res) => {

    let user = new UserModel({
        firstName: 'John',
        lastName: 'Doe',
        age: 30,
        email: 'johndoe@gmail.com',
        password: 'abcd1234',
        gender: 'male'
    });

   await user.save();
   res.send('User added successfully!');

});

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

