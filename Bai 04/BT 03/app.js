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

// Hàm tạo giao diện chung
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
            * {
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background: #f0f4f8;
                margin: 0;
                padding: 30px 15px;
            }

            .container {
                max-width: 850px;
                margin: auto;
                background: white;
                padding: 30px;
                border-radius: 14px;
                box-shadow: 0 3px 15px #00000015;
            }

            nav {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                margin-bottom: 30px;
            }

            nav a {
                text-decoration: none;
                color: white;
                background: #2563eb;
                padding: 11px 17px;
                border-radius: 7px;
            }

            nav a:hover {
                background: #1d4ed8;
            }

            h1 {
                color: #1d4ed8;
            }

            p {
                line-height: 1.7;
                color: #475569;
            }

            .card {
                background: #eff6ff;
                padding: 20px;
                margin-top: 15px;
                border-radius: 10px;
            }

            input {
                padding: 12px;
                width: 100%;
                max-width: 300px;
                border: 1px solid #ccc;
                border-radius: 6px;
            }

            button {
                padding: 12px 20px;
                border: none;
                background: #2563eb;
                color: white;
                border-radius: 6px;
                cursor: pointer;
            }

            footer {
                margin-top: 30px;
                text-align: center;
                color: #64748b;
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

            <footer>
                <p>© 2026 - Express Middleware</p>
            </footer>

        </div>
    </body>
    </html>
    `;
}

// 1. Trang chủ
app.get('/', (req, res) => {
    res.status(200).send(
        layout('Trang chủ', `
            <h1>Chào mừng đến với Website</h1>

            <p>
                Đây là trang chủ của ứng dụng Express.
            </p>

            <div class="card">
                <h3>Ứng dụng Middleware</h3>
                <p>
                    Theo dõi hoạt động và quản lý
                    yêu cầu truy cập máy chủ.
                </p>
            </div>

            <p>Trạng thái: Hoạt động bình thường.</p>
        `)
    );
});

// 2. Trang tin tức
app.get('/news', (req, res) => {
    res.status(200).send(
        layout('Tin tức', `
            <h1>Trang tin tức</h1>

            <div class="card">
                <h3>Tin tức công nghệ</h3>
                <p>
                    Node.js là nền tảng chạy JavaScript
                    phía máy chủ.
                </p>
            </div>

            <div class="card">
                <h3>Express Framework</h3>
                <p>
                    Express hỗ trợ xây dựng ứng dụng
                    web nhanh chóng và hiệu quả.
                </p>
            </div>
        `)
    );
});

// 3. Trang quản trị
app.get('/admin', auth, (req, res) => {
    res.status(200).send(
        layout('Quản trị', `
            <h1>Trang quản trị</h1>

            <div class="card">
                <h3>Đăng nhập thành công!</h3>
                <p>
                    Bạn đã được cấp quyền truy cập
                    khu vực quản trị.
                </p>
            </div>
        `)
    );
});

// 4. Trang thống kê
app.get('/stats', (req, res) => {
    res.status(200).send(
        layout('Thống kê', `
            <h1>Thống kê máy chủ</h1>

            <div class="card">
                <h2>
                    Tổng số yêu cầu:
                    ${getRequestCount()}
                </h2>

                <p>
                    Số yêu cầu được ghi nhận
                    kể từ khi máy chủ khởi động.
                </p>
            </div>
        `)
    );
});

// Xử lý HTTP 404
app.use((req, res) => {
    res.status(404).send(
        layout('404 Not Found', `
            <h1>404 - Không tìm thấy trang</h1>

            <p>
                Đường dẫn bạn truy cập không tồn tại.
            </p>

            <a href="/">Quay lại trang chủ</a>
        `)
    );
});

// Xử lý lỗi máy chủ HTTP 500
app.use((err, req, res, next) => {
    console.error('Lỗi máy chủ:', err.stack);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).send(
        layout('500 Server Error', `
            <h1>500 - Lỗi máy chủ</h1>
            <p>Đã xảy ra lỗi trong quá trình xử lý.</p>
        `)
    );
});

// Khởi động máy chủ
app.listen(PORT, () => {
    console.log(
        `Server dang chay tai port ${PORT}`
    );
});