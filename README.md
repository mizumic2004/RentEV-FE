<div align="center">
  
# 🚗⚡ GreenGo - Electric Vehicle Rental Platform

<img src="https://img.shields.io/badge/React-19.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
<img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/.NET-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt=".NET"/>
<img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
<img src="https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>

<br/>
<br/>

<p align="center">
  <strong>🌱 Nền tảng cho thuê xe điện hiện đại, thân thiện môi trường</strong>
</p>

<p align="center">
  <em>Trải nghiệm di chuyển xanh với hệ thống đặt xe thông minh, thanh toán tiện lợi và quản lý hiệu quả</em>
</p>

<br/>

[✨ Tính năng](#-tính-năng) •
[🛠️ Tech Stack](#️-tech-stack) •
[🚀 Cài đặt](#-cài-đặt) •
[📖 API](#-api-documentation) •
[🤝 Đóng góp](#-đóng-góp)

<br/>

---

</div>

## 📋 Giới thiệu

**GreenGo** là nền tảng cho thuê xe điện toàn diện, được xây dựng với mục tiêu thúc đẩy giao thông xanh và bền vững tại Việt Nam. Hệ thống cung cấp trải nghiệm thuê xe điện liền mạch từ đặt xe, thanh toán đến check-in/check-out tại các trạm.

### 🎯 Mục tiêu
- 💚 Thúc đẩy sử dụng phương tiện giao thông thân thiện môi trường
- ⚡ Đơn giản hóa quy trình thuê xe điện
- 📊 Cung cấp công cụ quản lý hiệu quả cho doanh nghiệp

<br/>

## ✨ Tính năng

<table>
<tr>
<td width="50%">

### 👤 Dành cho khách hàng (Renter)

- 🔐 **Đăng ký & Xác thực OTP** qua email
- 🚗 **Duyệt xe điện** với bộ lọc thông minh
- 📅 **Đặt xe online** nhanh chóng
- 💳 **Thanh toán** tích hợp PayOS
- 📍 **Chọn trạm** nhận/trả xe tiện lợi
- ⭐ **Đánh giá** sau chuyến đi
- 📱 **Giao diện responsive** đẹp mắt

</td>
<td width="50%">

### 🛠️ Dành cho Admin/Staff

- 📊 **Dashboard** thống kê tổng quan
- 👥 **Quản lý người dùng** & phân quyền
- 🚙 **Quản lý xe** (thêm/sửa/xóa)
- 📍 **Quản lý trạm** cho thuê xe
- ✅ **Check-in/Check-out** xe
- 📝 **Quản lý hợp đồng** thuê xe
- ⚠️ **Quản lý phạt** vi phạm
- 💰 **Báo cáo doanh thu** chi tiết

</td>
</tr>
</table>

<br/>

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="50%">

### 🎨 Frontend

| Công nghệ | Phiên bản |
|-----------|-----------|
| ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black) | 19.1 |
| ![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | 5.8 |
| ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | 7.1 |
| ![Ant Design](https://img.shields.io/badge/-Ant%20Design-0170FE?style=flat-square&logo=antdesign&logoColor=white) | 6.0 |
| ![React Router](https://img.shields.io/badge/-React%20Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) | 7.9 |
| ![Axios](https://img.shields.io/badge/-Axios-5A29E4?style=flat-square&logo=axios&logoColor=white) | 1.13 |

</td>
<td align="center" width="50%">

### ⚙️ Backend

| Công nghệ | Phiên bản |
|-----------|-----------|
| ![.NET](https://img.shields.io/badge/-.NET%20Core-512BD4?style=flat-square&logo=dotnet&logoColor=white) | 8.0 |
| ![EF Core](https://img.shields.io/badge/-Entity%20Framework-512BD4?style=flat-square&logo=dotnet&logoColor=white) | Core |
| ![MySQL](https://img.shields.io/badge/-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) | 8.0 |
| ![JWT](https://img.shields.io/badge/-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white) | Auth |
| ![Swagger](https://img.shields.io/badge/-Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black) | OpenAPI |
| ![AutoMapper](https://img.shields.io/badge/-AutoMapper-BE1F2D?style=flat-square&logoColor=white) | Latest |

</td>
</tr>
</table>

### 🔗 Tích hợp bên thứ ba
- 💳 **PayOS** - Cổng thanh toán
- 📧 **SMTP Gmail** - Gửi email xác thực OTP
- 🐳 **Docker** - Container hóa ứng dụng

<br/>

## 📁 Cấu trúc dự án

```
RentEV/
├── 📂 Backend/
│   ├── 📂 APIRentEV/           # Web API Layer
│   │   ├── Controllers/        # API Controllers
│   │   ├── Mapper/             # AutoMapper Profiles
│   │   ├── Helpers/            # Utility classes
│   │   └── Extensions/         # Extension methods
│   ├── 📂 Repository/          # Data Access Layer
│   │   ├── Models/             # Entity models
│   │   ├── Repositories/       # Repository classes
│   │   ├── DTO/                # Data Transfer Objects
│   │   └── Migrations/         # EF Core migrations
│   └── 📂 Service/             # Business Logic Layer
│       ├── Interface/          # Service interfaces
│       ├── Services/           # Service implementations
│       └── Configs/            # Configuration classes
│
├── 📂 greengo-auth/            # Frontend Application
│   ├── 📂 src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ui/             # Base UI components
│   │   │   ├── landing/        # Landing page components
│   │   │   ├── dashboard/      # Admin dashboard components
│   │   │   └── layouts/        # Layout components
│   │   ├── pages/              # Page components
│   │   │   ├── auth/           # Authentication pages
│   │   │   ├── public/         # Public pages
│   │   │   └── dashboard/      # Admin pages
│   │   ├── services/           # API service calls
│   │   ├── types/              # TypeScript types
│   │   └── utils/              # Utility functions
│   └── 📂 public/              # Static assets
│
└── 📂 Database/                # Database scripts
```

<br/>

## 🚀 Cài đặt

### 📋 Yêu cầu

- **Node.js** >= 18.x
- **.NET SDK** >= 8.0
- **MySQL** >= 8.0
- **Git**

### 🔧 Hướng dẫn cài đặt

#### 1️⃣ Clone repository

```bash
git clone https://github.com/your-username/RentEV.git
cd RentEV
```

#### 2️⃣ Cài đặt Backend

```bash
# Di chuyển vào thư mục Backend
cd Backend/APIRentEV

# Restore packages
dotnet restore

# Cập nhật connection string trong appsettings.json
# Sau đó chạy migrations
dotnet ef database update --project ../Repository

# Chạy API
dotnet run
```

> 📍 API sẽ chạy tại: `http://localhost:5248`  
> 📍 Swagger UI: `http://localhost:5248/swagger`

#### 3️⃣ Cài đặt Frontend

```bash
# Di chuyển vào thư mục Frontend
cd greengo-auth

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

> 📍 Frontend sẽ chạy tại: `http://localhost:5173`

### 🐳 Chạy với Docker

```bash
# Build và chạy tất cả services
docker-compose up --build
```

<br/>

## ⚙️ Cấu hình

### Backend (`appsettings.json`)

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=rentev;User=root;Password=yourpassword;"
  },
  "Jwt": {
    "Key": "your-super-secret-key-here",
    "Issuer": "https://your-domain.com",
    "Audience": "http://localhost:5173"
  },
  "PayOS": {
    "ClientId": "your-client-id",
    "ApiKey": "your-api-key",
    "ChecksumKey": "your-checksum-key"
  },
  "EmailSettings": {
    "SmtpServer": "smtp.gmail.com",
    "Port": 587,
    "Username": "your-email@gmail.com",
    "Password": "your-app-password"
  }
}
```

<br/>

## 📖 API Documentation

### 🔐 Authentication

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `POST` | `/api/authen/login` | Đăng nhập |
| `POST` | `/api/authen/register` | Đăng ký tài khoản |
| `POST` | `/api/authen/verify-email` | Xác thực email OTP |
| `POST` | `/api/authen/resend-otp` | Gửi lại mã OTP |

### 🚗 Vehicles

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/api/vehicle` | Lấy danh sách xe |
| `GET` | `/api/vehicle/{id}` | Lấy chi tiết xe |
| `POST` | `/api/vehicle` | Thêm xe mới |
| `PUT` | `/api/vehicle/{id}` | Cập nhật xe |
| `DELETE` | `/api/vehicle/{id}` | Xóa xe |

### 📍 Stations

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/api/station` | Lấy danh sách trạm |
| `GET` | `/api/station/{id}` | Lấy chi tiết trạm |
| `POST` | `/api/station` | Thêm trạm mới |
| `PUT` | `/api/station/{id}` | Cập nhật trạm |

### 📋 Rentals

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `GET` | `/api/rental` | Lấy danh sách thuê xe |
| `POST` | `/api/rental` | Tạo đơn thuê xe |
| `PUT` | `/api/rental/{id}/checkin` | Check-in xe |
| `PUT` | `/api/rental/{id}/checkout` | Check-out xe |

### 💳 Payments

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `POST` | `/api/payment/create` | Tạo thanh toán |
| `GET` | `/api/payment/callback` | Callback từ PayOS |

> 📚 Xem đầy đủ tài liệu API tại: `http://localhost:5248/swagger`

<br/>

## 🖼️ Screenshots

<div align="center">
<table>
<tr>
<td align="center">
<img src="https://via.placeholder.com/400x250/1a1a2e/10B981?text=🏠+Trang+chủ" alt="Homepage"/>
<br/><em>Trang chủ</em>
</td>
<td align="center">
<img src="https://via.placeholder.com/400x250/1a1a2e/3B82F6?text=🚗+Danh+sách+xe" alt="Vehicles"/>
<br/><em>Danh sách xe</em>
</td>
</tr>
<tr>
<td align="center">
<img src="https://via.placeholder.com/400x250/1a1a2e/8B5CF6?text=📊+Dashboard" alt="Dashboard"/>
<br/><em>Admin Dashboard</em>
</td>
<td align="center">
<img src="https://via.placeholder.com/400x250/1a1a2e/EC4899?text=💳+Thanh+toán" alt="Payment"/>
<br/><em>Trang thanh toán</em>
</td>
</tr>
</table>
</div>

<br/>

## 👥 Phân quyền

| Role | Quyền hạn |
|------|-----------|
| 🟢 **RENTER** | Xem xe, đặt xe, thanh toán, đánh giá |
| 🟡 **STAFF** | Quản lý xe, trạm, check-in/out, xem users |
| 🔴 **ADMIN** | Toàn quyền + Quản lý staff, xem doanh thu |

<br/>

## 🤝 Đóng góp

Chúng tôi rất hoan nghênh mọi đóng góp! 

1. Fork dự án
2. Tạo branch tính năng (`git checkout -b feature/TinhNangMoi`)
3. Commit thay đổi (`git commit -m 'Thêm tính năng mới'`)
4. Push lên branch (`git push origin feature/TinhNangMoi`)
5. Mở Pull Request

<br/>

## 📄 License

Dự án này được phân phối dưới giấy phép **MIT License**. Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

<br/>

---

<div align="center">

### ⭐ Nếu dự án hữu ích, hãy cho chúng tôi một star!

<br/>

**Made with 💚 by GreenGo Team**

<br/>

<a href="#">
  <img src="https://img.shields.io/badge/⬆️_Về_đầu_trang-10B981?style=for-the-badge" alt="Back to top"/>
</a>

</div>

