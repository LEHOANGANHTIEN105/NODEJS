const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Trang tin tức</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>TRANG TIN TỨC</h1>

                <p>Chào mừng bạn đến với trang tin tức của website!</p>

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
});

module.exports = router;