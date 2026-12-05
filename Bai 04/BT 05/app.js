const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const sachRoutes = require('./routes/sachRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(logger);

// Chia sẻ query cho EJS
app.use((req, res, next) => {
    res.locals.query = req.query;
    next();
});

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/sach');
});

// Routes quản lý sách
app.use('/sach', sachRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
    const err = new Error('Đường dẫn bạn truy cập không tồn tại!');
    err.status = 404;
    next(err);
});

// Middleware xử lý lỗi
app.use(errorHandler);

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
