function logger(req, res, next) {
    const time = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh'
    });

    console.log(
        `[${time}] ${req.method} ${req.path}`
    );

    next();
}

module.exports = logger;