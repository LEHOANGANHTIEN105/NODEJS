# BÀI 04 - XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

## 1. Các chức năng chính

- Sử dụng Node.js và Express.js để xây dựng ứng dụng.
- Sử dụng Handlebars để thiết kế giao diện.
- Xây dựng biểu mẫu nhập họ tên sinh viên.
- Nhập điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
- Sử dụng phương thức POST để tiếp nhận dữ liệu từ biểu mẫu.
- Tính điểm trung bình theo trọng số 20%, 30% và 50%.
- Hiển thị kết quả điểm trung bình.
- Xếp loại học tập dựa trên điểm trung bình.
- Kiểm tra dữ liệu đầu vào, đảm bảo điểm nằm trong khoảng từ 0 đến 10.
- Xây dựng Middleware xử lý lỗi và đường dẫn không tồn tại.
- Triển khai ứng dụng trên Hosting Render.
- Cập nhật ứng dụng trên Hosting thông qua việc cập nhật mã nguồn GitHub.

## 2. Thực hiện và chạy trên máy cá nhân (localhost)

### Bước 1: Khởi tạo thư mục dự án

Mở Terminal trong Visual Studio Code và di chuyển đến thư mục BT 04:

```powershell
cd "D:\MyNodeJS\Bai 04\BT 04"
```

### Bước 2: Khởi tạo dự án Node.js

```powershell
npm init -y
```

### Bước 3: Cài đặt thư viện

```powershell
npm install express express-handlebars
```

### Bước 4: Tạo chương trình

Tạo các tập tin và thư mục:

- `app.js`: Khởi tạo máy chủ Express.js, cấu hình Handlebars và khai báo các đường dẫn.
- `views/layouts/main.handlebars`: Tạo bố cục giao diện chính.
- `views/index.handlebars`: Xây dựng biểu mẫu nhập điểm và hiển thị kết quả.
- `views/error.handlebars`: Xây dựng giao diện thông báo lỗi.
- `public/style.css`: Thiết kế giao diện website theo phong cách trắng đen.
- `package.json`: Quản lý thông tin dự án và các thư viện sử dụng.
- `package-lock.json`: Lưu thông tin phiên bản các thư viện đã cài đặt.
- `images/`: Lưu các hình ảnh minh chứng quá trình thực hiện.

### Bước 5: Khởi chạy ứng dụng

Chạy lệnh:

```powershell
node app.js
```

Kết quả hiển thị trong Terminal:

```text
Server đang chạy tại http://localhost:3000
```

### Bước 6: Kiểm tra các chức năng

**1. Trang chủ – Giao diện nhập thông tin sinh viên:**

http://localhost:3000/

**2. Nhập thông tin và tính điểm:**

- Họ tên: Lê Hoàng Anh Tiên
- Điểm thường xuyên: 7
- Điểm giữa kỳ: 8
- Điểm cuối kỳ: 9

**3. Kiểm tra công thức tính điểm trung bình:**

```text
ĐTB = (Điểm thường xuyên × 20%)
    + (Điểm giữa kỳ × 30%)
    + (Điểm cuối kỳ × 50%)

ĐTB = (7 × 0.2) + (8 × 0.3) + (9 × 0.5)

ĐTB = 8.30
```

**4. Kiểm tra xếp loại học tập:**

- Từ 8.0 đến 10: Giỏi.
- Từ 6.5 đến dưới 8.0: Khá.
- Từ 5.0 đến dưới 6.5: Trung bình.
- Từ 3.5 đến dưới 5.0: Yếu.
- Dưới 3.5: Kém.

**5. Kiểm tra dữ liệu đầu vào:**

- Không nhập họ tên.
- Không nhập đầy đủ điểm.
- Nhập điểm nhỏ hơn 0.
- Nhập điểm lớn hơn 10.
- Nhập dữ liệu không hợp lệ.

**6. Kiểm tra Middleware xử lý lỗi:**

Truy cập đường dẫn không tồn tại:

http://localhost:3000/404

Ứng dụng hiển thị thông báo không tìm thấy trang yêu cầu.

### Bước 7: Hình ảnh kết quả

Các ảnh minh chứng được lưu trong thư mục `images`.

**1. Khởi tạo dự án Node.js:**

![Khởi tạo dự án](images/01_KhoiTaoDuAn.png)

**2. Cài đặt thư viện Express và Handlebars:**

![Cài đặt thư viện](images/02_CaiDatThuVien.png)

**3. Giao diện nhập thông tin sinh viên:**

![Giao diện nhập điểm](images/03_GiaoDienNhapDiem.png)

**4. Kết quả tính điểm trung bình và xếp loại:**

![Kết quả tính điểm](images/04_KetQuaTinhDiem.png)

**5. Kiểm tra dữ liệu đầu vào:**

![Kiểm tra dữ liệu](images/05_KiemTraDuLieu.png)

**6. Middleware xử lý lỗi:**

![Xử lý lỗi](images/06_XuLyLoi.png)

**7. Server Logs trên Render:**

![Server Logs](images/07_ServerLogsRender.png)

---

## 3. Khảo sát các dịch vụ Hosting miễn phí

Khảo sát 3 dịch vụ Hosting hỗ trợ triển khai ứng dụng Node.js:

### 3.1. Render

- Hỗ trợ Node.js và Express.js.
- Có gói miễn phí.
- Có thể kết nối trực tiếp với GitHub.
- Hỗ trợ triển khai ứng dụng thông qua Web Service.
- Có chức năng xem Server Logs.

Website: https://render.com/

### 3.2. Koyeb

- Hỗ trợ triển khai ứng dụng Node.js.
- Có thể triển khai ứng dụng từ GitHub.
- Có các gói dịch vụ với giới hạn tài nguyên khác nhau.

Website: https://www.koyeb.com/

### 3.3. Vercel

- Hỗ trợ triển khai ứng dụng Express.js.
- Có thể kết nối với GitHub.
- Phù hợp với các ứng dụng web sử dụng kiến trúc serverless.

Website: https://vercel.com/

## 4. Lựa chọn Hosting và triển khai ứng dụng

Sau khi khảo sát, em lựa chọn **Render** để triển khai ứng dụng tính điểm trung bình và xếp loại học tập.

### 4.1. Lý do lựa chọn

- Dễ sử dụng.
- Hỗ trợ Node.js và Express.js.
- Có gói miễn phí.
- Có thể kết nối với GitHub để triển khai dự án.
- Hỗ trợ tự động cập nhật ứng dụng khi mã nguồn GitHub thay đổi.
- Có chức năng xem Server Logs để theo dõi hoạt động của máy chủ.

### 4.2. Cấu hình triển khai

- Hosting: Render.
- Loại dịch vụ: Web Service.
- Git Repository: LEHOANGANHTIEN105/NODEJS.
- Branch: main.
- Root Directory: `Bai 04/BT 04`.
- Build Command: `npm install`.
- Start Command: `npm start`.
- Instance Type: Free (nếu gói này được chọn).

### 4.3. Kết quả triển khai

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường link Render.

**Link ứng dụng:**

https://ung-dung-tinh-diem-hoc-tap.onrender.com

**Ảnh minh chứng triển khai thành công:**

![Render Deploy Success](images/07_RenderDeploy.png)

### 4.4. Kiểm tra ứng dụng trên Hosting

Sau khi triển khai, truy cập website Render để kiểm tra:

- Giao diện nhập thông tin sinh viên.
- Chức năng tính điểm trung bình.
- Chức năng xếp loại học tập.
- Chức năng kiểm tra dữ liệu đầu vào.
- Chức năng xử lý lỗi.

### 4.5. Cập nhật ứng dụng thông qua GitHub

Thực hiện thay đổi mã nguồn hoặc giao diện ứng dụng, sau đó cập nhật lên GitHub bằng các lệnh:

```powershell
git add .
git commit -m "Cap nhat ung dung tinh diem"
git push origin main
```

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường link Render

**Ảnh minh chứng triển trai thành công:**

![Render Deploy Success](images/08_RenderDeploySuccess.png)

## 5. Kết luận

Đã hoàn thành ứng dụng tính điểm trung bình và xếp loại học tập bằng Node.js, Express.js và Handlebars với các chức năng theo yêu cầu.

Ứng dụng đã xây dựng được biểu mẫu nhập thông tin sinh viên, tiếp nhận dữ liệu bằng phương thức POST, tính điểm trung bình theo trọng số 20%, 30% và 50%, đồng thời hiển thị kết quả và xếp loại học tập.

Ngoài ra, ứng dụng đã thực hiện kiểm tra dữ liệu đầu vào và xây dựng Middleware xử lý lỗi.

Ứng dụng được triển khai trên nền tảng Hosting Render và thực hiện cập nhật mã nguồn thông qua GitHub để triển khai phiên bản mới.
