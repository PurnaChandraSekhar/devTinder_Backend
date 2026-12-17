const authMiddleware = (req, res, next) => {
    console.log('authenticating user...');

    const token = 'abcs';
    const userAuthorized = token === 'abc';

    if (!userAuthorized) {
       res.status(401).send('user not authorized');
    } else {
        next();
    }
};

export { authMiddleware };