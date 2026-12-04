function logger(req, res, next) {
    const thoiGian = new Date().toLocaleString('vi-VN');

    console.log('========== SERVER LOG ==========');
    console.log('Thời gian:', thoiGian);
    console.log('Phương thức:', req.method);
    console.log('Đường dẫn:', req.originalUrl);
    console.log('================================');

    next();
}

module.exports = logger;