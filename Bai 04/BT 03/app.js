const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Import Middleware
const logger = require('./middleware/logger');

const {
    requestCounter,
    getRequestCount
} = require('./middleware/requestCounter');

const auth = require('./middleware/auth');

// Sử dụng Middleware
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(requestCounter);

// Giao diện chung
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background: #f0f4f8;
                margin: 0;
                padding: 30px;
            }

            .container {
                max-width: 800px;
                margin: auto;
                background: white;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0 3px 12px #ccc;
            }

            nav {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
                margin-bottom: 25px;
            }

            nav a {
                text-decoration: none;
                color: white;
                background: #2563eb;
                padding: 10px 16px;
                border-radius: 6px;
            }

            h1 {
                color: #1d4ed8;
            }

            input, button {
                padding: 10px;
                margin: 8px 0;
            }

            button {
                background: #2563eb;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
        </style>
    </head>

    <body>
        <div class="container">
            <nav>
                <a href="/">Trang chủ</a>
                <a href="/news">Tin tức</a>
                <a href="/admin">Quản trị</a>
                <a href="/stats">Thống kê</a>
            </nav>

            ${content}
        </div>
    </body>
    </html>
    `;
}

// 1. Trang chủ /
app.get('/', (req, res) => {
    res.status(200).send(
        layout('Trang chủ', `
            <h1>Chào mừng đến với Website</h1>
            <p>Đây là trang chủ của ứng dụng Express.</p>
            <p>Ứng dụng đang hoạt động bình thường.</p>
        `)
    );
});

// 2. Trang tin tức /news
app.get('/news', (req, res) => {
    res.status(200).send(
        layout('Tin tức', `
            <h1>Trang tin tức</h1>
            <h3>Tin tức công nghệ</h3>
            <p>Node.js là nền tảng chạy JavaScript phía máy chủ.</p>

            <h3>Express Framework</h3>
            <p>Express giúp xây dựng ứng dụng web nhanh chóng.</p>
        `)
    );
});

// 3. Trang quản trị /admin
app.get('/admin', auth, (req, res) => {
    res.status(200).send(
        layout('Quản trị', `
            <h1>Trang quản trị</h1>
            <p>Chúc mừng! Bạn đã truy cập thành công.</p>
            <p>Đây là khu vực dành cho quản trị viên.</p>
        `)
    );
});

// 4. Trang thống kê /stats
app.get('/stats', (req, res) => {
    res.status(200).send(
        layout('Thống kê', `
            <h1>Thống kê máy chủ</h1>
            <h2>Tổng số yêu cầu: ${getRequestCount()}</h2>
            <p>Số lượng yêu cầu được ghi nhận kể từ khi
               máy chủ khởi động.</p>
        `)
    );
});

// Xử lý đường dẫn không tồn tại: HTTP 404
app.use((req, res) => {
    res.status(404).send(
        layout('404 Not Found', `
            <h1>404 - Không tìm thấy trang</h1>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a href="/">Quay lại trang chủ</a>
        `)
    );
});

// Xử lý lỗi máy chủ: HTTP 500
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).send(
        layout('500 Server Error', `
            <h1>500 - Lỗi máy chủ</h1>
            <p>Đã xảy ra lỗi trong quá trình xử lý.</p>
        `)
    );
});

// Khởi động Server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
