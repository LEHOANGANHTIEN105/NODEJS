const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Handlebars
app.engine('handlebars', engine({
    defaultLayout: 'main'
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Hàm xếp loại
function xepLoai(dtb) {
    if (dtb >= 8) return 'Giỏi';
    if (dtb >= 6.5) return 'Khá';
    if (dtb >= 5) return 'Trung bình';
    if (dtb >= 3.5) return 'Yếu';
    return 'Kém';
}

// Trang chủ - GET
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Ứng dụng tính điểm trung bình'
    });
});

// Nhận dữ liệu - POST
app.post('/tinh-diem', (req, res, next) => {
    try {
        const { hoTen, diemTX, diemGK, diemCK } = req.body;

        // Kiểm tra họ tên
        if (!hoTen || !hoTen.trim()) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm',
                error: 'Vui lòng nhập họ tên!'
            });
        }

        // Kiểm tra điểm
        const diem = [diemTX, diemGK, diemCK];

        if (diem.some(d => d === '' || d === undefined)) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm',
                error: 'Vui lòng nhập đầy đủ các điểm!'
            });
        }

        const tx = Number(diemTX);
        const gk = Number(diemGK);
        const ck = Number(diemCK);

        if (![tx, gk, ck].every(
            d => Number.isFinite(d) && d >= 0 && d <= 10
        )) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm',
                error: 'Điểm phải là số từ 0 đến 10!'
            });
        }

        // Tính điểm trung bình
        const dtb = tx * 0.2 + gk * 0.3 + ck * 0.5;

        // Hiển thị kết quả
        res.render('index', {
            title: 'Kết quả học tập',
            ketQua: {
                hoTen: hoTen.trim(),
                diemTX: tx,
                diemGK: gk,
                diemCK: ck,
                dtb: dtb.toFixed(2),
                xepLoai: xepLoai(dtb)
            }
        });

    } catch (error) {
        next(error);
    }
});

// Xử lý favicon không tồn tại
app.get('/favicon.ico', (req, res) => {
    res.status(204).end();
});

// Middleware xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
    const error = new Error('Không tìm thấy trang yêu cầu!');
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).render('error', {
        title: 'Có lỗi xảy ra',
        message: err.status === 404
            ? err.message
            : 'Lỗi máy chủ! Vui lòng thử lại sau.'
    });
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
