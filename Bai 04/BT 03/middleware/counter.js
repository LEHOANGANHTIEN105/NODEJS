let soLuongYeuCau = 0;

function counter(req, res, next) {
    soLuongYeuCau++;

    req.soLuongYeuCau = soLuongYeuCau;

    next();
}

module.exports = counter;