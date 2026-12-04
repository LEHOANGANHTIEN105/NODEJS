const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Import dữ liệu sản phẩm
const products = require('./data/products');

// Sử dụng thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Hàm hiển thị giao diện
function showPage(req, res) {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
}

// Trang chủ
app.get('/', showPage);

// 1. Hiển thị danh sách sản phẩm
app.get('/products', showPage);

// 2. Xem chi tiết sản phẩm
app.get('/products/:id', showPage);

// 3. Tìm kiếm sản phẩm theo tên
app.get('/search', showPage);

// 4. Lọc sản phẩm theo giá
app.get('/filter', showPage);


// ================= API LẤY DỮ LIỆU =================

// API danh sách sản phẩm
app.get('/api/products', (req, res) => {
    res.json(products);
});

// API chi tiết sản phẩm
app.get('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Không tìm thấy sản phẩm!'
        });
    }

    res.json(product);
});

// API tìm kiếm sản phẩm
app.get('/api/search', (req, res) => {
    const name = req.query.name;

    if (!name) {
        return res.status(400).json({
            message: 'Vui lòng nhập tên sản phẩm!'
        });
    }

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    if (result.length === 0) {
        return res.status(404).json({
            message: 'Không tìm thấy sản phẩm!'
        });
    }

    res.json(result);
});

// API lọc sản phẩm theo giá
app.get('/api/filter', (req, res) => {
    const maxPrice = Number(req.query.maxPrice);

    if (!req.query.maxPrice ||
        !Number.isFinite(maxPrice) ||
        maxPrice < 0) {
        return res.status(400).json({
            message: 'Giá không hợp lệ!'
        });
    }

    const result = products.filter(p => p.price <= maxPrice);

    if (result.length === 0) {
        return res.status(404).json({
            message: 'Không có sản phẩm phù hợp!'
        });
    }

    res.json(result);
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send('<h1>404 - Trang không tồn tại!</h1>');
});

// Khởi động server
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server đang chạy tại cổng ${PORT}`);
});
