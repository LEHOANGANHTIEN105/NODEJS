const SachModel = require('../models/sachModel');

// Kiểm tra link ảnh
function kiemTraLinkAnh(url) {
    if (!url) return true;

    try {
        const link = new URL(url);

        return (
            link.protocol === 'http:' ||
            link.protocol === 'https:'
        );
    } catch {
        return false;
    }
}

// Kiểm tra dữ liệu sách
function kiemTraDuLieu(data) {
    if (
        !data.maSach ||
        !data.ten ||
        !data.tacGia ||
        !data.theLoai ||
        data.namXB === '' ||
        data.soLuong === ''
    ) {
        return 'Vui lòng nhập đầy đủ thông tin!';
    }

    const nam = Number(data.namXB);
    const soLuong = Number(data.soLuong);

    if (
        !Number.isInteger(nam) ||
        nam < 0 ||
        !Number.isInteger(soLuong) ||
        soLuong < 0
    ) {
        return 'Năm xuất bản và số lượng phải là số nguyên không âm!';
    }

    if (!kiemTraLinkAnh(data.hinhAnh)) {
        return 'Link ảnh không hợp lệ!';
    }

    return '';
}

// Hiển thị danh sách
exports.getAll = (req, res) => {
    const danhSachSach = SachModel.getAll();

    res.render('sach/index', {
        title: 'Quản lý sách',
        danhSachSach,
        tuKhoa: ''
    });
};

// Chi tiết sách
exports.getDetail = (req, res, next) => {
    const sach = SachModel.getById(req.params.id);

    if (!sach) {
        const err = new Error('Không tìm thấy sách!');
        err.status = 404;
        return next(err);
    }

    res.render('sach/detail', {
        title: 'Chi tiết sách',
        sach
    });
};

// Form thêm sách
exports.createForm = (req, res) => {
    res.render('sach/create', {
        title: 'Thêm sách',
        loi: '',
        sach: {}
    });
};

// Xử lý thêm sách
exports.create = (req, res) => {
    const data = {
        maSach: (req.body.maSach || '').trim(),
        ten: (req.body.ten || '').trim(),
        tacGia: (req.body.tacGia || '').trim(),
        theLoai: (req.body.theLoai || '').trim(),
        namXB: req.body.namXB,
        soLuong: req.body.soLuong,
        hinhAnh: (req.body.hinhAnh || '').trim()
    };

    const loi = kiemTraDuLieu(data);

    if (loi) {
        return res.status(400).render('sach/create', {
            title: 'Thêm sách',
            loi,
            sach: data
        });
    }

    if (SachModel.exists(data.maSach)) {
        return res.status(400).render('sach/create', {
            title: 'Thêm sách',
            loi: 'Mã sách đã tồn tại!',
            sach: data
        });
    }

    data.namXB = Number(data.namXB);
    data.soLuong = Number(data.soLuong);

    SachModel.create(data);

    res.redirect('/sach?thongbao=them');
};

// Form sửa sách
exports.editForm = (req, res, next) => {
    const sach = SachModel.getById(req.params.id);

    if (!sach) {
        const err = new Error('Không tìm thấy sách cần sửa!');
        err.status = 404;
        return next(err);
    }

    res.render('sach/edit', {
        title: 'Sửa sách',
        sach,
        loi: ''
    });
};

// Xử lý sửa sách
exports.update = (req, res, next) => {
    const sachCu = SachModel.getById(req.params.id);

    if (!sachCu) {
        const err = new Error('Không tìm thấy sách cần cập nhật!');
        err.status = 404;
        return next(err);
    }

    const data = {
        maSach: sachCu.maSach,
        ten: (req.body.ten || '').trim(),
        tacGia: (req.body.tacGia || '').trim(),
        theLoai: (req.body.theLoai || '').trim(),
        namXB: req.body.namXB,
        soLuong: req.body.soLuong,
        hinhAnh: (req.body.hinhAnh || '').trim()
    };

    const loi = kiemTraDuLieu(data);

    if (loi) {
        return res.status(400).render('sach/edit', {
            title: 'Sửa sách',
            sach: data,
            loi
        });
    }

    data.namXB = Number(data.namXB);
    data.soLuong = Number(data.soLuong);

    SachModel.update(req.params.id, data);

    res.redirect('/sach?thongbao=sua');
};

// Xóa sách
exports.delete = (req, res, next) => {
    const thanhCong = SachModel.delete(req.params.id);

    if (!thanhCong) {
        const err = new Error('Không tìm thấy sách cần xóa!');
        err.status = 404;
        return next(err);
    }

    res.redirect('/sach?thongbao=xoa');
};

// Tìm kiếm
exports.search = (req, res) => {
    const tuKhoa = (req.query.name || '').trim();

    const danhSachSach = tuKhoa
        ? SachModel.search(tuKhoa)
        : SachModel.getAll();

    res.render('sach/index', {
        title: 'Tìm kiếm sách',
        danhSachSach,
        tuKhoa
    });
};