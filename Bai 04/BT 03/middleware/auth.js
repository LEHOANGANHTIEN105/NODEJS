function auth(req, res, next) {
    const accessCode =
        req.query.code || req.headers['x-access-code'];

    if (accessCode === '123456') {
        next();
    } else {
        res.status(403).send(`
            <h1>403 - Forbidden</h1>
            <p>Bạn không có quyền truy cập trang quản trị!</p>
            <a href="/">Quay lại trang chủ</a>
        `);
    }
}

module.exports = auth;