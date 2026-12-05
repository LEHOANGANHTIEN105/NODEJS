# BÀI 05 – XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN

## 1. Giới thiệu

Xây dựng ứng dụng quản lý sách sử dụng Node.js và Express.js, tổ chức mã nguồn theo mô hình MVC (Model – View – Controller).

Ứng dụng hỗ trợ quản lý thông tin sách trong thư viện thông qua giao diện website.

### Các chức năng chính

- Hiển thị danh sách sách.
- Xem thông tin chi tiết của từng quyển sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách theo tên, tác giả hoặc mã sách.
- Hiển thị hình ảnh bìa sách thông qua đường dẫn URL.
- Kiểm tra dữ liệu đầu vào khi thêm và chỉnh sửa sách.
- Kiểm tra đường dẫn hình ảnh hợp lệ.
- Sử dụng Middleware ghi nhận hoạt động và xử lý lỗi.
- Xây dựng giao diện website bằng EJS và CSS.
- Triển khai ứng dụng trên Hosting Render.
- Cập nhật ứng dụng thông qua GitHub.

## 2. Thực hiện và chạy trên máy cá nhân (localhost)

### Bước 1: Khởi tạo thư mục dự án

Mở Terminal trong Visual Studio Code và di chuyển đến thư mục BT05:

```powershell
cd "D:\MyNodeJS\Bai 04\BT 05"
```

### Bước 2: Khởi tạo dự án Node.js

```powershell
npm init -y
```

### Bước 3: Cài đặt thư viện

```powershell
npm install express ejs
```

Nếu dự án sử dụng thêm thư viện khác, cài đặt theo các lệnh tương ứng.

### Bước 5: Khởi chạy ứng dụng

Chạy lệnh:

```powershell
npm start
```

Hoặc:

```powershell
node app.js
```

Kết quả hiển thị trong Terminal:

```text
Server đang chạy tại http://localhost:3000
```

Truy cập ứng dụng tại:

http://localhost:3000/sach

### Bước 6: Kiểm tra các chức năng

**1. Trang danh sách sách**

Truy cập:

http://localhost:3000/sach

Hiển thị danh sách sách với các thông tin:

- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.
- Năm xuất bản.
- Số lượng.
- Hình ảnh bìa sách.

**2. Xem chi tiết sách**

Chọn chức năng xem chi tiết để hiển thị đầy đủ thông tin của quyển sách.

**3. Thêm sách mới**

Nhập các thông tin cần thiết:

- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.
- Năm xuất bản.
- Số lượng.
- Đường dẫn hình ảnh.

Sau đó nhấn nút thêm sách để lưu thông tin.

**4. Chỉnh sửa thông tin sách**

Chọn chức năng sửa để cập nhật thông tin sách đã có.

**5. Xóa sách**

Chọn chức năng xóa và xác nhận để xóa sách khỏi danh sách.

**6. Tìm kiếm sách**

Nhập từ khóa để tìm kiếm sách theo tên, tác giả hoặc mã sách.

**7. Kiểm tra dữ liệu đầu vào**

Thử nhập dữ liệu không hợp lệ để kiểm tra chức năng kiểm tra dữ liệu:

- Không nhập mã sách.
- Không nhập tên sách.
- Bỏ trống thông tin bắt buộc.
- Nhập năm xuất bản hoặc số lượng không hợp lệ.
- Nhập đường dẫn hình ảnh không đúng định dạng.

**8. Kiểm tra Middleware xử lý lỗi**

Truy cập một đường dẫn không tồn tại để kiểm tra khả năng xử lý lỗi của ứng dụng.

http://localhost:3000/404

Ứng dụng hiển thị trang thông báo lỗi phù hợp.

### Bước 7: Hình ảnh kết quả

Các hình ảnh minh chứng được lưu trong thư mục `images`.

**1. Khởi tạo dự án Node.js**

![Khởi tạo dự án](images/01_KhoiTaoDuAn.png)

**2. Cài đặt thư viện**

![Cài đặt thư viện](images/02_CaiDatThuVien.png)

**3. Giao diện danh sách sách**

![Danh sách sách](images/03_DanhSachSach.png)

**4. Xem chi tiết sách**

![Chi tiết sách](images/04_ChiTietSach.png)

**5. Thêm sách mới**

![Thêm sách](images/05_ThemSach.png)

**6. Chỉnh sửa thông tin sách**

![Chỉnh sửa sách](images/06_SuaSach.png)

**7. Xóa sách**

![Xóa sách](images/07_XoaSach.png)

**8. Tìm kiếm sách**

![Tìm kiếm sách](images/08_TimKiemSach.png)

**9. Kiểm tra dữ liệu và xử lý lỗi**

![Kiểm tra lỗi](images/09_KiemTraLoi.png)

---

## 3. Khảo sát các dịch vụ Hosting miễn phí

Khảo sát một số dịch vụ Hosting có khả năng triển khai ứng dụng Node.js:

### 3.1. Render

- Hỗ trợ Node.js và Express.js.
- Có gói dịch vụ miễn phí.
- Kết nối trực tiếp với GitHub.
- Hỗ trợ triển khai ứng dụng thông qua Web Service.
- Có chức năng xem Server Logs.

Website: https://render.com/

### 3.2. Koyeb

- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể triển khai mã nguồn từ GitHub.
- Cung cấp các gói dịch vụ với giới hạn tài nguyên khác nhau.

Website: https://www.koyeb.com/

### 3.3. Vercel

- Hỗ trợ triển khai ứng dụng web sử dụng Node.js.
- Có thể kết nối với GitHub.
- Phù hợp với các ứng dụng sử dụng kiến trúc serverless.

Website: https://vercel.com/

## 4. Lựa chọn Hosting và triển khai ứng dụng

Sau khi khảo sát, lựa chọn **Render** để triển khai ứng dụng quản lý sách.

### 4.1. Lý do lựa chọn

- Giao diện dễ sử dụng.
- Hỗ trợ Node.js và Express.js.
- Có gói dịch vụ miễn phí.
- Có thể kết nối với GitHub.
- Hỗ trợ tự động triển khai khi mã nguồn GitHub được cập nhật.
- Có chức năng xem Server Logs để theo dõi hoạt động của máy chủ.

### 4.2. Cấu hình triển khai

Thông tin cấu hình trên Render:

- Hosting: Render.
- Loại dịch vụ: Web Service.
- Git Repository: `LEHOANGANHTIEN105/NODEJS`.
- Branch: `main`.
- Root Directory: `Bai 04/BT 05`.
- Build Command: `npm install`.
- Start Command: `npm start`.
- Instance Type: Free.

Lưu ý: Trong `app.js`, sử dụng cổng được cung cấp bởi môi trường Hosting:

```javascript
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
```

Trong `package.json`, cấu hình lệnh khởi chạy:

```json
"scripts": {
    "start": "node app.js"
}
```

### 4.3. Kết quả triển khai

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường dẫn Render.

**Link ứng dụng:**

https://website-quan-ly-thu-vien.onrender.com

**Ảnh minh chứng triển khai thành công:**

![Render Deploy Success](images/10_RenderDeploySuccess.png)

**Ảnh Server Logs:**

![Server Logs Render](images/11_ServerLogsRender.png)

### 4.4. Kiểm tra ứng dụng trên Hosting

Sau khi triển khai, truy cập đường dẫn Render để kiểm tra:

- Giao diện danh sách sách.
- Chức năng xem chi tiết sách.
- Chức năng thêm sách.
- Chức năng chỉnh sửa sách.
- Chức năng xóa sách.
- Chức năng tìm kiếm sách.
- Chức năng kiểm tra dữ liệu đầu vào.
- Chức năng xử lý lỗi.

## 5. Kết luận

Đã hoàn thành ứng dụng quản lý sách sử dụng Node.js, Express.js và EJS theo mô hình MVC.

Ứng dụng xây dựng được các chức năng cơ bản như hiển thị danh sách sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách. Ngoài ra, ứng dụng còn hỗ trợ hiển thị hình ảnh bìa sách, kiểm tra dữ liệu đầu vào và sử dụng Middleware để ghi nhận hoạt động, xử lý lỗi.

Giao diện website được thiết kế bằng HTML và CSS, hỗ trợ hiển thị trên máy tính và các thiết bị có kích thước màn hình nhỏ.

Ứng dụng được triển khai trên nền tảng Hosting Render và hỗ trợ cập nhật mã nguồn thông qua GitHub.