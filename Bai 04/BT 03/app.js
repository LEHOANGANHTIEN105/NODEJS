const express = require('express');
const app = express();

const logger = require('./middleware/logger');
const counter = require('./middleware/counter');

const homeRouter = require('./routes/home');
const newsRouter = require('./routes/news');
const adminRouter = require('./routes/admin');
const statsRouter = require('./routes/stats');

// Cấu hình
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Sử dụng Middleware
app.use(logger);
app.use(counter);

// Các trang
app.use('/', homeRouter);
app.use('/news', newsRouter);
app.use('/admin', adminRouter);
app.use('/stats', statsRouter);

// Xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Không tìm thấy trang!</h1>
        <a href="/">Quay lại trang chủ</a>
    `);
});

// Khởi động server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
