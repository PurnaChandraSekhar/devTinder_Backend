import express from 'express';
const app = express();

//request handler from express.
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
const requestHandler1 = (req, res, next) => {
      try {
        const myUser = 'user not found';
        if (myUser == 'user not found') {
            throw new Error('user not found!');
        }
    } catch (error) {
        next(error);
    }
};

const errorHandler = (err, req, res, next) => {
  res.status(401).send({response: `${err.message}`});
};

app.use('/user', requestHandler1, errorHandler);


app.listen('3000', () => {
    console.log("Hello!");
});