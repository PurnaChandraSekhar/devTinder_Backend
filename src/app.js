import express from 'express';
import {authMiddleware} from './middlewares/authMiddleware.js';
import {connectDB} from './configs/database.js'
import { UserModel } from './models/user.js';

const app = express();

app.use(express.json());

//SignUp user.
app.use('/signup', async ( req, res, next) => {
    console.log('inside signup route', req.body);
    // use whitelisting of fields.
    const { firstName, lastName, email, password, age, gender } = req.body;
    try {
        let user = new UserModel({ firstName, lastName, email, password, age, gender });

        await user.save();
        // throw new Error('Error in DB'); // intentional error
        console.log('db saved');
        res.send('User added successfully!');
    } catch (error) {
        console.log('error...')
        next(error);
    }
});

//Feed API -> gets all users
app.use('/getUsers', async (req, res, next) => {
    try {
        let users = await UserModel.find({});
        res.status(200).send(users);
    } catch (error) {
        next(error);
    }
})

//search user by name
app.use('/findUser', async (req, res, next) => {
    try {
        // let users = await UserModel.find({ firstName: req.body.firstName }); // returns matching firstname doc's
        let users = await UserModel.findOne({ firstName: req.body.firstName }); // returns only 1 oldest matching doc.

        //TODO: error handling -> check the length of res and send appropritate response.
        res.status(200).send(users);
    } catch (error) {
        next(error);
    }
})

//update user by email
app.use('/updateUser', async (req, res, next) => {
    try {
        // let users = await UserModel.updateOne({ email: req.body.email }, { age: req.body.age });
        await UserModel.findByIdAndUpdate( //id, req body, options
            req.body.id,
            {
                $set: req.body
            },
            {
                new: true,
                runValidators: true
            }

        )

        //TODO: error handling -> check the length of res and send appropritate response.
        res.status(200).send({"message": "User data updated!"});
    } catch (error) {
        next(error);
    }
})

//delete user by id
app.use('/deleteUser', async (req, res, next) => {
    try {
        let users = await UserModel.findByIdAndDelete(req.body._id);
        
        //TODO: error handling -> check the length of res and send appropritate response.
        res.status(200).send({"message": "User data deleted!"});
    } catch (error) {
        next(error);
    }
})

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

