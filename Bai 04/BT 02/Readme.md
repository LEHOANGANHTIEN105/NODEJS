# BÀI 02 - XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

## 1. Giới thiệu

Xây dựng ứng dụng quản lý sản phẩm bằng Node.js và Express.js.

Ứng dụng sử dụng HTML và CSS để thiết kế giao diện, hiển thị danh sách sản phẩm và thực hiện các chức năng:

- Hiển thị danh sách sản phẩm.
- Xem chi tiết sản phẩm theo ID.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá tối đa.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Hiển thị thông báo khi truy cập đường dẫn không tồn tại.

Dữ liệu sản phẩm được lưu trong tập tin `data/products.js`.

## 2. Thực hiện và chạy trên máy cá nhân (localhost)

### Bước 1: Khởi tạo thư mục dự án

Mở Terminal trong Visual Studio Code và di chuyển đến thư mục Bt02:

```powershell
cd "D:\MyNodeJS\Bai 04\Bt02"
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

- `app.js`: Xử lý server Express.js và các đường dẫn.
- `data/products.js`: Lưu trữ danh sách sản phẩm.
- `public/index.html`: Xây dựng giao diện và hiển thị sản phẩm.
- `public/style.css`: Thiết kế giao diện website.
- `package.json`: Quản lý thông tin dự án và thư viện.

### Bước 5: Khởi chạy ứng dụng

Chạy lệnh:

```powershell
node app.js
```

Kết quả hiển thị trong Terminal:

```text
Server chạy tại http://localhost:3000
```

### Bước 6: Kiểm tra các chức năng

**1. Trang chủ:**

http://localhost:3000

**2. Danh sách sản phẩm:**

http://localhost:3000/products

**3. Chi tiết sản phẩm:**

http://localhost:3000/products/1

**4. Tìm kiếm sản phẩm theo tên:**

http://localhost:3000/search?name=Laptop

**5. Lọc sản phẩm theo giá tối đa:**

http://localhost:3000/filter?maxPrice=3000000

**6. Kiểm tra sản phẩm không tồn tại:**

http://localhost:3000/products/100

**7. Kiểm tra tìm kiếm không có kết quả:**

http://localhost:3000/search?name=ABC

**8. Kiểm tra đường dẫn không tồn tại:**

http://localhost:3000/404

### Bước 7: Hình ảnh kết quả

Các ảnh minh chứng được lưu trong thư mục `images`.

1. Cấu trúc thư mục:

![Cấu trúc thư mục](images/01_CauTrucThuMuc.png)

3. Khởi tạo dự án:

![Khởi tạo dự án](images/02_KhoiTaoDuAn.png)

4.  Cài đặt Express:

![Cài đặt Express](images/03_CaiDatExpress.png)

5. Chạy server:

![Chạy Server](images/04_ChayServer.png)

6. Danh sách sản phẩm:

![Danh sách sản phẩm](images/05_DanhSachSanPham.png)

7. Chi tiết sản phẩm:

![Chi tiết sản phẩm](images/06_ChiTietSanPham.png)

8. Tìm kiếm sản phẩm:

![Tìm kiếm sản phẩm](images/07_TimKiemSanPham.png)

9. Lọc sản phẩm:

![Lọc sản phẩm](images/08_LocSanPham.png)

10. Không tìm thấy sản phẩm:

![Không tìm thấy sản phẩm](images/09_KhongTimThaySanPham.png)

11. Lỗi 404:

![Lỗi 404](images/10_Loi404.png)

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

Sau khi khảo sát, em lựa chọn **Render** để triển khai ứng dụng quản lý sản phẩm.

### 4.1. Lý do lựa chọn

- Dễ sử dụng.
- Hỗ trợ Node.js và Express.js.
- Có gói miễn phí.
- Có thể kết nối với GitHub để triển khai dự án.

### 4.2. Cấu hình triển khai

- Hosting: Render
- Loại dịch vụ: Web Service
- Git Repository: LEHOANGANHTIEN105/NODEJS
- Branch: main
- Root Directory: `Bai04/Bt02`
- Build Command: `npm install`
- Start Command: `npm start`
- Instance Type: Free

### 4.3. Kết quả triển khai

Sau khi triển khai thành công, ứng dụng có thể truy cập thông qua đường link Render.

**Link ứng dụng:**

https://nodejs-1zw0.onrender.com

Ảnh minh chứng triển khai thành công 

![Render Deploy Success](images/11_RenderDeploySuccess.png)

## 5. Kết luận

Đã hoàn thành ứng dụng quản lý sản phẩm bằng Node.js và Express.js với các chức năng hiển thị danh sách, xem chi tiết, tìm kiếm và lọc sản phẩm theo giá.

Ứng dụng đã được kiểm tra trên localhost và triển khai trên nền tảng Hosting miễn phí Render.
