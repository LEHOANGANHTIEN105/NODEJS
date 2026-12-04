function auth(req, res, next) {
    const accessCode =
        req.query.code ||
        req.headers['x-access-code'];

    const ADMIN_CODE =
        process.env.ADMIN_CODE || '123456';

    if (accessCode === ADMIN_CODE) {
        next();
    } else {
        res.status(403).send(`
            <h1>403 - Forbidden</h1>
            <p>Ban khong co quyen truy cap trang quan tri!</p>
            <a href="/">Quay lai trang chu</a>
        `);
    }
}

module.exports = auth;