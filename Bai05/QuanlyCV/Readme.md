# BÀI 05 – XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN (QUANLYCV)

## I. GIỚI THIỆU

### 1. Mô tả

Xây dựng REST API quản lý công việc cá nhân bằng Node.js, Express.js và MongoDB.

Ứng dụng cho phép người dùng quản lý công việc thông qua các chức năng thêm, xem, cập nhật, xóa và lọc công việc.

### 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Visual Studio Code
- GitHub
- Render
- MongoDB Atlas

### 3. Các trường dữ liệu

| Tên trường | Mô tả |
|---|---|
| title | Tên công việc |
| description | Mô tả công việc |
| deadline | Thời hạn hoàn thành |
| priority | Mức độ ưu tiên |
| status | Trạng thái công việc |

### 4. Cấu trúc thư mục

```text
NodeJS/
└── Bai05/
    └── QuanlyCV/
        ├── config/
        │   └── db.js
        ├── controllers/
        │   └── taskController.js
        ├── models/
        │   └── Task.js
        ├── routes/
        │   └── taskRoutes.js
        ├── images/
        ├── .env
        ├── .gitignore
        ├── package.json
        ├── package-lock.json
        ├── server.js
        └── README.md
```

---

# II. HƯỚNG DẪN CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN (LOCALHOST)

## 1. CHUẨN BỊ MÔI TRƯỜNG

Cài đặt các công cụ cần thiết:

- Node.js
- MongoDB
- MongoDB Compass
- Visual Studio Code
- Postman

## 2. CÁC BƯỚC THỰC HIỆN

### Bước 1: Mở dự án

Mở thư mục `QuanlyCV` bằng Visual Studio Code.

### Bước 2: Cài đặt các thư viện

Mở Terminal tại thư mục dự án và thực hiện lệnh:

```bash
npm install
```

### Bước 3: Cấu hình kết nối MongoDB

Tạo file `.env` tại thư mục gốc của dự án:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/QuanlyCV
```

Trong đó:
- PORT: Cổng chạy ứng dụng.
- MONGO_URI: Chuỗi kết nối đến MongoDB.

### Bước 4: Khởi chạy ứng dụng

Chạy lệnh:

```bash
npm run dev
```

Ứng dụng chạy tại địa chỉ:

`http://localhost:3000`

### Bước 5: Kiểm tra dữ liệu MongoDB

Mở MongoDB Compass và kết nối:

`mongodb://127.0.0.1:27017`

Database: `QuanlyCV`

Collection: `tasks`

### Bước 6: Kiểm thử API bằng Postman

Địa chỉ API:

`http://localhost:3000/api/tasks`

## 3. DANH SÁCH CÁC API

| STT | Phương thức | Endpoint | Chức năng |
|---|---|---|---|
| 1 | GET | `/api/tasks` | Lấy danh sách công việc |
| 2 | GET | `/api/tasks/:id` | Xem chi tiết công việc |
| 3 | POST | `/api/tasks` | Thêm công việc mới |
| 4 | PUT | `/api/tasks/:id` | Cập nhật công việc |
| 5 | DELETE | `/api/tasks/:id` | Xóa công việc |
| 6 | GET | `/api/tasks?status=completed` | Lọc theo trạng thái |
| 7 | GET | `/api/tasks?priority=high` | Lọc theo mức độ ưu tiên |

## 4. KẾT QUẢ CHẠY TRÊN LOCALHOST

### 5.1. Kết quả chạy Server

<img src="images/01-server-localhost.png" width="500">

### 5.2. Kết quả lưu dữ liệu trên MongoDB Compass

<img src="images/02-mongodb-compass.png" width="500">

### 5.3. Kết quả kiểm thử 7 API bằng Postman

**API 1 – GET: Lấy danh sách công việc**

<img src="images/03-api-get-all.png" width="500">

**API 2 – GET: Xem chi tiết công việc**

<img src="images/04-api-get-detail.png" width="500">

**API 3 – POST: Thêm công việc**

<img src="images/05-api-post.png" width="500">

**API 4 – PUT: Cập nhật công việc**

<img src="images/06-api-put" width="500">

**API 5 – DELETE: Xóa công việc**

<img src="images/07-api-delete.png" width="500">

**API 6 – GET: Lọc theo trạng thái completed**

<img src="images/08-api-filter-status.png" width="500">

**API 7 – GET: Lọc theo mức độ ưu tiên high**

<img src="images/09-api-filter-priority.png" width="500">

## 5. KIỂM THỬ CÁC TRƯỜNG HỢP LỖI

Ứng dụng sử dụng các mã trạng thái HTTP phù hợp:

| Mã HTTP | Ý nghĩa | Trường hợp |
|---|---|---|
| 200 | OK | Truy vấn, cập nhật, xóa thành công |
| 201 | Created | Tạo công việc thành công |
| 400 | Bad Request | Dữ liệu không hợp lệ |
| 404 | Not Found | Không tìm thấy công việc |
| 500 | Internal Server Error | Lỗi máy chủ |

### 5.1. Kiểm thử HTTP 400

Gửi dữ liệu thiếu trường `title`.

Kết quả: Server trả về `400 Bad Request`.

<img src="images/10-error-400.png" width="500">


### 5.2. Kiểm thử HTTP 404

Gửi yêu cầu tìm kiếm công việc có ID hợp lệ nhưng không tồn tại.

Kết quả: Server trả về `404 Not Found`.

<img src="images/11-error-404.png" width="500">

### 5.3. Kiểm thử HTTP 500

Kiểm tra trường hợp phát sinh lỗi trong quá trình xử lý phía máy chủ.

Kết quả: Server trả về `500 Internal Server Error`.

<img src="images/12-error-500.png" width="500">

---

# II. TRIỂN KHAI ỨNG DỤNG TRÊN HOSTING MIỄN PHÍ

## 1. CÔNG CỤ TRIỂN KHAI

- GitHub: Lưu trữ mã nguồn.
- Render: Triển khai ứng dụng Node.js.
- MongoDB Atlas: Lưu trữ cơ sở dữ liệu trực tuyến.

## 2. CÁC BƯỚC TRIỂN KHAI

### Bước 1: Đưa mã nguồn lên GitHub

Repository:

https://github.com/LEHOANGANHTIEN105/NODEJS

Cấu trúc bài tập:

`NodeJS/Bai05/QuanlyCV`

### Bước 2: Tạo cơ sở dữ liệu MongoDB Atlas

- Tạo tài khoản MongoDB Atlas.
- Tạo Cluster.
- Tạo Database User.
- Cấu hình quyền truy cập mạng.
- Lấy chuỗi kết nối MongoDB Atlas.

### Bước 3: Tạo Web Service trên Render

- Truy cập https://render.com/
- Đăng nhập tài khoản.
- Chọn New Web Service.
- Kết nối repository GitHub.
- Chọn dự án cần triển khai.

### Bước 4: Cấu hình ứng dụng

Build Command:

```bash
npm install
```

Start Command:

```bash
npm start
```

### Bước 5: Cấu hình biến môi trường

Vào mục Environment trên Render và thêm:

| Key | Value |
|---|---|
| MONGO_URI | Chuỗi kết nối MongoDB Atlas |
| PORT | Cổng do Render cung cấp hoặc cấu hình tương thích |

### Bước 6: Triển khai ứng dụng

Nhấn Deploy và theo dõi Logs.

Khi triển khai thành công, kiểm tra trạng thái dịch vụ và kết nối MongoDB.

## 3. KẾT QUẢ TRIỂN KHAI

**Nền tảng:** Render

**Cơ sở dữ liệu:** MongoDB Atlas

**Đường link ứng dụng:**

https://quanlycv-il5y.onrender.com

**Đường link kiểm thử API:**

`[URL RENDER]/api/tasks`

**Ảnh minh chứng triển khai:**

[BỔ SUNG ẢNH RENDER DEPLOY SUCCEEDED VÀ KẾT QUẢ API HOẠT ĐỘNG]

<img src="images/RENDER_DEPLOY_SUCCEEDED.png" width="500">

<img src="images/KET_QUA_API.png" width="500">

---

# 4. KẾT LUẬN

Các chức năng đã xây dựng:

- Lấy danh sách công việc.
- Xem chi tiết công việc.
- Thêm công việc mới.
- Cập nhật công việc.
- Xóa công việc.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.

Ứng dụng sử dụng JSON để trao đổi dữ liệu, tổ chức mã nguồn thành các thành phần models, controllers và routes, đồng thời xử lý các mã trạng thái HTTP phù hợp.

Các API được kiểm thử bằng Postman và dữ liệu được lưu trữ trong MongoDB.