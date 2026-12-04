
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Trang chủ</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>QUẢN LÝ MÁY CHỦ NODE.JS</h1>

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
