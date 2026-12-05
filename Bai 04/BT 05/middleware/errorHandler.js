module.exports = (err, req, res, next) => {
    console.error('Lỗi:', err.message);

    res.status(err.status || 500).render('error', {
        title: 'Có lỗi xảy ra',
        message: err.message || 'Lỗi máy chủ!'
    });
};