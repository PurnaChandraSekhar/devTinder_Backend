import express from 'express';
import {authMiddleware} from './middlewares/authMiddleware.js';
import {connectDB} from './configs/database.js'

const app = express();

//route handler from express.
// app.use('/user', (req, res, next) => {
//     try {
//         const myUser = 'user not found';
//         if (myUser == 'user not found') {
//             throw new Error('user not found!');
//         }
//     } catch (error) {
//         next(error);
//     }
// },
// //Error handler middleware from express
// (err, req, res, next) => {
//     res.status(401).send({response: `${err.message}`});
// }
// );


//modular code of request handler.
// const requestHandler1 = (req, res, next) => {
//       try {
//         const myUser = 'user not found';
//         if (myUser == 'user not found') {
//             throw new Error('user not found!');
//         }
//     } catch (error) {
//         next(error);
//     }
// };

// const errorHandler = (err, req, res, next) => {
//   res.status(401).send({response: `${err.message}`});
// };

// app.use('/user', requestHandler1, errorHandler); // 1 way of writing.
// // app.use('/user', [requestHandler1, requestHandler2, requestHandler3], errorHandler); // 2 way of writing.


// app.use('/admin', authMiddleware);

// app.use('/admin/getData', (req, res) => {
//     console.log('fetching user data...');
//     res.status(200).send({message: 'User data is sent!'});
// });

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

