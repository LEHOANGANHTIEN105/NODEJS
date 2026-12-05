let danhSachSach = [
    {
        maSach: 'S001',
        ten: 'Dế Mèn Phiêu Lưu Ký',
        tacGia: 'Tô Hoài',
        theLoai: 'Thiếu nhi',
        namXB: 1941,
        soLuong: 15,
        hinhAnh: 'https://bizweb.dktcdn.net/100/576/749/products/de-men-phieu-luu-ky-bia-cung-0239ab2672e24281a4552876f06c5bf1-0f83de9b-7ba8-4b4b-8417-5e97f6418e99.jpg?v=1782790383340'
    },
    {
        maSach: 'S002',
        ten: 'Cha Giàu Cha Nghèo',
        tacGia: 'Robert Kiyosaki',
        theLoai: 'Tài chính',
        namXB: 1997,
        soLuong: 17,
        hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP25R7dACSTCZKvkz9AJRXiJRztfSvlwfRGTnTaBGIGgZGWgo4IXetJIzq&s=10'
    },
    {
        maSach: 'S003',
        ten: 'Không Gia Đình',
        tacGia: 'Hector Malot',
        theLoai: 'Văn học',
        namXB: 1878,
        soLuong: 10,
        hinhAnh: 'https://www.netabooks.vn/Data/Sites/1/Product/42598/khong-gia-dinh.jpg'
    },
    {
        maSach: 'S004',
        ten: 'Đồi Gió Hú',
        tacGia: 'Emily Brontë',
        theLoai: 'Văn học',
        namXB: 1847,
        soLuong: 14,
        hinhAnh: 'https://cdn.hstatic.net/products/200000481913/1223faa6-b706-4dbf-a5a4-8494b7bf4c4d_5bd40268f7f541aca79d2fb247e6062d_master.jpg'
    },
    {
        maSach: 'S005',
        ten: 'Tuần Làm Việc 4 Giờ',
        tacGia: 'Timothy Ferriss',
        theLoai: 'Kỹ năng',
        namXB: 2007,
        soLuong: 9,
        hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtifuuvzKo9FGy4p7fnZcx2rKmESzycF_fxlAjKRHjkjfoFI40UYa9Xrc&s=10'
    },
    {
        maSach: 'S006',
        ten: 'Lược Sử Thời Gian',
        tacGia: 'Stephen Hawking',
        theLoai: 'Khoa học',
        namXB: 1988,
        soLuong: 11,
        hinhAnh: 'https://pos.nvncdn.com/fd5775-40602/ps/20240514_rYPhuXWWty.png?v=1715657833'
    },
    {
        maSach: 'S007',
        ten: 'Sherlock Holmes',
        tacGia: 'Arthur Conan Doyle',
        theLoai: 'Trinh thám',
        namXB: 1892,
        soLuong: 14,
        hinhAnh: 'https://product.hstatic.net/1000217031/product/sherlock_holmes_14x20.5cm_ban_thuong_out_608097313fd64cd1bb99f711c486e9af.png'
    },
    {
        maSach: 'S008',
        ten: 'Cà Phê Cùng Tony',
        tacGia: 'Tony Buổi Sáng',
        theLoai: 'Kỹ năng',
        namXB: 2015,
        soLuong: 18,
        hinhAnh: 'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/02825a7e5af04f8793ba6013cb649406~tplv-o3syd03w52-origin-jpeg.jpeg?from=1432613627'
    },
    {
        maSach: 'S009',
        ten: 'Hoàng Tử Bé',
        tacGia: 'Antoine de Saint-Exupéry',
        theLoai: 'Thiếu nhi',
        namXB: 1943,
        soLuong: 25,
        hinhAnh: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl7ClbovZBEdtCJ9vJEyCbwaU8v55azcTotoDGcfshLA&s=10'
    },
    {
        maSach: 'S010',
        ten: 'Nhà Giả Kim',
        tacGia: 'Paulo Coelho',
        theLoai: 'Tiểu thuyết',
        namXB: 1988,
        soLuong: 12,
        hinhAnh: 'https://cdn1.fahasa.com/media/catalog/product/8/9/8935235226272_1.jpg'
    }
];

class SachModel {

    // Lấy danh sách sách
    static getAll() {
        return danhSachSach;
    }

    // Tìm sách theo mã
    static getById(maSach) {
        return danhSachSach.find(
            sach => sach.maSach === maSach
        );
    }

    // Thêm sách
    static create(sach) {
        danhSachSach.push(sach);
    }

    // Cập nhật sách
    static update(maSach, sachMoi) {
        const index = danhSachSach.findIndex(
            sach => sach.maSach === maSach
        );

        if (index === -1) {
            return false;
        }

        danhSachSach[index] = sachMoi;
        return true;
    }

    // Xóa sách
    static delete(maSach) {
        const index = danhSachSach.findIndex(
            sach => sach.maSach === maSach
        );

        if (index === -1) {
            return false;
        }

        danhSachSach.splice(index, 1);
        return true;
    }

    // Tìm kiếm sách
    static search(keyword) {
        const tuKhoa = String(keyword || '').trim().toLowerCase();

        return danhSachSach.filter(sach =>
            sach.ten.toLowerCase().includes(tuKhoa) ||
            sach.tacGia.toLowerCase().includes(tuKhoa) ||
            sach.maSach.toLowerCase().includes(tuKhoa)
        );
    }

    // Kiểm tra mã sách
    static exists(maSach) {
        return danhSachSach.some(
            sach => sach.maSach === maSach
        );
    }
}

module.exports = SachModel;