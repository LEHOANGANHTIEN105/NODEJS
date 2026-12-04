# BÀI 03 - XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 1. Các chức năng chính:

- Xây dựng trang chủ `/`.
- Xây dựng trang tin tức `/news`.
- Xây dựng trang quản trị `/admin`.
- Xây dựng trang thống kê `/stats`.
- Tạo Middleware ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn truy cập.
- Tạo Middleware đếm số lượng yêu cầu gửi đến máy chủ.
- Kiểm soát truy cập trang quản trị bằng mã truy cập giả lập.
- Xử lý các trạng thái HTTP 200, 403 và 404.
- Quan sát Server Logs khi người dùng truy cập ứng dụng.

## 2. Thực hiện và chạy trên máy cá nhân (localhost)

### Bước 1: Khởi tạo thư mục dự án

Mở Terminal trong Visual Studio Code và di chuyển đến thư mục Bt03:

```powershell
cd "D:\MyNodeJS\Bai 04\BT 03"
```

### Bước 2: Khởi tạo dự án Node.js

```powershell
npm init -y
```

### Bước 3: Cài đặt Express.js

```powershell
npm install express
```

### Bước 4: Tạo chương trình

Tạo các tập tin và thư mục:

- `app.js`: Khởi tạo máy chủ Express.js và khai báo các đường dẫn.
- `middleware/logger.js`: Ghi nhật ký hoạt động của máy chủ.
- `middleware/counter.js`: Đếm số lượng yêu cầu gửi đến máy chủ.
- `routes/home.js`: Xử lý trang chủ.
- `routes/news.js`: Xử lý trang tin tức.
- `routes/admin.js`: Xử lý trang quản trị và kiểm tra mã truy cập.
- `routes/stats.js`: Xử lý trang thống kê.
- `public/style.css`: Thiết kế giao diện website.
- `package.json`: Quản lý thông tin dự án và thư viện.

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

**1. Trang chủ:**

http://localhost:3000/

**2. Trang tin tức:**

http://localhost:3000/news

**3. Trang quản trị:**

http://localhost:3000/admin

**4. Truy cập trang quản trị bằng mã đúng:**

http://localhost:3000/admin?code=100506

**5. Trang thống kê:**

http://localhost:3000/stats

**6. Kiểm tra trạng thái HTTP 403:**

http://localhost:3000/admin

**7. Kiểm tra trạng thái HTTP 404:**

http://localhost:3000/404

### Bước 7: Hình ảnh kết quả

Các ảnh minh chứng được lưu trong thư mục `images`.

**1. Trang chủ:**

![Trang chủ](images/01_TrangChu.png)

**2. Trang tin tức:**

![Trang tin tức](images/02_TrangTinTuc.png)

**3. Truy cập bị từ chối 403:**

![Truy cập bị từ chối 403](images/03_TruyCapBiTuChoi.png)

**4. Trang quản trị:**

![Trang quản trị](images/04_TrangQuanTri.png)

**5. Trang thống kê:**

![Trang thống kê](images/05_TrangThongKe.png)

**6. Lỗi không tìm thấy trang 404:**

![Lỗi 404](images/06_KhongTimThayTrang.png)

**7. Server Logs trên Render:**

![Server Logs](images/07_ServerLogsRender.png.png)

---

## 3. Khảo sát các dịch vụ Hosting miễn phí

Khảo sát 3 dịch vụ Hosting hỗ trợ triển khai ứng dụng Node.js:

### 3.1. Render

- Hỗ trợ Node.js và Express.js.
- Có gói miễn phí.
- Có thể kết nối trực tiếp với GitHub.
- Hỗ trợ triển khai ứng dụng thông qua Web Service.

Website: https://render.com/

### 3.2. Koyeb

- Hỗ trợ triển khai ứng dụng Node.js.
- Có gói miễn phí với giới hạn tài nguyên.
- Có thể triển khai ứng dụng từ GitHub.

Website: https://www.koyeb.com/

### 3.3. Vercel

- Hỗ trợ triển khai ứng dụng Express.js.
- Có thể kết nối với GitHub.
- Phù hợp với các ứng dụng web sử dụng kiến trúc serverless.

Website: https://vercel.com/

## 4. Lựa chọn Hosting và triển khai ứng dụng

Sau khi khảo sát, em lựa chọn **Render** để triển khai ứng dụng quản lý truy cập máy chủ.

### 4.1. Lý do lựa chọn

- Dễ sử dụng.
- Hỗ trợ Node.js và Express.js.
- Có gói miễn phí.
- Có thể kết nối với GitHub để triển khai dự án.
- Có chức năng xem Server Logs để theo dõi hoạt động của máy chủ.

### 4.2. Cấu hình triển khai

- Hosting: Render.
- Loại dịch vụ: Web Service.
- Git Repository: LEHOANGANHTIEN105/NODEJS.
- Branch: main.
- Root Directory: `Bai04/Bt03`.
- Build Command: `npm install`.
- Start Command: `node app.js`.
- Instance Type: Free.

### 4.3. Kết quả triển khai

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường link Render.

**Link ứng dụng:**

https://he-thong-giam-sat-truy-cap.onrender.com

**Ảnh minh chứng triển khai thành công:**

![Render Deploy Success](images/08_RenderDeploySuccess.png.png)

### 4.4. Quan sát Server Logs

Sau khi triển khai ứng dụng trên Render, truy cập mục Logs để quan sát hoạt động của máy chủ.

Server Logs hiển thị các thông tin:

- Thời gian người dùng truy cập.
- Phương thức HTTP.
- Đường dẫn được truy cập.

Thông qua Server Logs, có thể theo dõi các yêu cầu gửi đến máy chủ khi người dùng sử dụng ứng dụng.

## 5. Kết luận

Đã hoàn thành ứng dụng Middleware và kiểm soát truy cập bằng Node.js và Express.js với các chức năng theo yêu cầu.

Ứng dụng đã xây dựng được các trang chủ, tin tức, quản trị và thống kê. Đồng thời sử dụng Middleware để ghi nhật ký, đếm số lượng yêu cầu và kiểm soát truy cập trang quản trị.

Các trạng thái HTTP 200, 403 và 404 đã được xử lý và kiểm tra trên máy cá nhân.

Ngoài ra, ứng dụng đã được triển khai trên nền tảng Hosting miễn phí Render và sử dụng Server Logs để theo dõi hoạt động của máy chủ.
