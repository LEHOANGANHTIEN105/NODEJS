const express = require('express');
const router = express.Router();

// Middleware kiểm tra mã truy cập
function kiemTraMa(req, res, next) {
    const maTruyCap = req.query.code;

    if (maTruyCap === '100506') {
        next();
    } else {
        res.status(403).send(`
            <!DOCTYPE html>
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <title>Truy cập bị từ chối</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <h1>403 - TRUY CẬP BỊ TỪ CHỐI</h1>
                    <p>Vui lòng nhập đúng mã truy cập!</p>

                    <form action="/admin" method="GET">
                        <input type="password"
                            name="code"
                            placeholder="Nhập mã truy cập"
                            required>
                        <button type="submit">Đăng nhập</button>
                    </form>

                    <nav>
                        <a href="/">Trang chủ</a>
                        <a href="/news">Tin tức</a>
                        <a href="/admin">Quản trị</a>
                        <a href="/stats">Thống kê</a>
                    </nav>
                </div>
            </body>
            </html>
        `);
    }
}

router.get('/', kiemTraMa, (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Trang quản trị</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>TRANG QUẢN TRỊ</h1>

                <p>Đăng nhập thành công!</p>
                <p>Chào mừng bạn đến với trang quản trị.</p>

                <nav>
                    <a href="/">Trang chủ</a>
                    <a href="/news">Tin tức</a>
                    <a href="/admin?code=100506">Quản trị</a>
                    <a href="/stats">Thống kê</a>
                </nav>
            </div>
        </body>
        </html>
    `);
});

module.exports = router;