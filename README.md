# 📅 Website Đặt Lịch Hẹn Gặp Mặt

Website đặt lịch hẹn gặp mặt khách hàng với giao diện hiện đại, thân thiện và dễ sử dụng.

## 📋 Tính Năng

- ✅ **4 bước đặt lịch đơn giản:**
  - Chọn loại dịch vụ (Tư vấn, Họp trực tiếp, Thuyết trình, Khác)
  - Chọn ngày (lịch tháng, không cho chọn ngày quá khứ)
  - Chọn giờ (nhiều khung giờ từ 8:00 - 17:30)
  - Nhập thông tin khách hàng

- ✅ **Giao diện hiện đại:**
  - Responsive design (tương thích mobile, tablet, desktop)
  - Hiệu ứng chuyển động mượt mà
  - Thanh tiến trình hiển thị bước hiện tại
  - Màu sắc gradient đẹp mắt

- ✅ **Tích hợp Backend API:**
  - Kiểm tra lịch trống tự động
  - Gửi dữ liệu đặt lịch lên server
  - Nhận mã đặt lịch từ server

- ✅ **Xác nhận đặt lịch:**
  - Hiển thị thông tin đặt lịch đầy đủ
  - Mã đặt lịch duy nhất
  - Nút đặt lịch mới

## 🗂️ Cấu Trúc Thư Mục

```
.
├── index.html          # File HTML chính
├── style.css           # Tất cả CSS
├── script.js           # Tất cả JavaScript
├── images/             # Hình ảnh (nếu có)
├── assets/             # Font chữ và file khác (nếu có)
└── README.md           # File hướng dẫn này
```

## 🚀 Cách Sử Dụng

### 1. Mở Website

Mở file `index.html` trong trình duyệt web:
- Double-click vào file `index.html`
- Hoặc mở bằng trình duyệt: File → Open → Chọn `index.html`

### 2. Sử dụng với Backend (Tùy chọn)

Nếu bạn có backend server chạy:

1. **Cấu hình API URL:**
   - Mở file `script.js`
   - Tìm dòng: `const API_BASE_URL = 'http://localhost:3000/api';`
   - Thay đổi URL thành địa chỉ backend của bạn

2. **Chạy Backend:**
   - Xem hướng dẫn trong folder `backend-booking/`
   - Đảm bảo backend đang chạy trước khi sử dụng website

3. **Test:**
   - Mở website và thử đặt lịch
   - Kiểm tra console (F12) để xem lỗi nếu có

### 3. Sử dụng không có Backend

Website vẫn hoạt động bình thường mà không cần backend:
- Dữ liệu sẽ được hiển thị ở bước xác nhận
- Không lưu vào database
- Phù hợp cho demo hoặc test giao diện

## 🎨 Tùy Chỉnh

### Thay đổi màu sắc

Mở file `style.css` và tìm các biến màu:

```css
/* Màu chính */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Màu thành công */
background: #4caf50;
```

### Thay đổi khung giờ

Mở file `script.js` và tìm mảng `timeSlots`:

```javascript
const timeSlots = [
    '08:00', '08:30', '09:00', ...
];
```

### Thay đổi loại dịch vụ

Mở file `index.html` và tìm phần service options:

```html
<div class="service-option" data-service="consultation">
    <h3>💼 Tư Vấn</h3>
    <p>30 phút</p>
</div>
```

## 📱 Responsive Design

Website tự động điều chỉnh giao diện cho:
- **Desktop:** Hiển thị đầy đủ, layout rộng
- **Tablet:** Điều chỉnh kích thước phù hợp
- **Mobile:** Layout dọc, dễ sử dụng trên màn hình nhỏ

## 🔧 Yêu Cầu

- Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)
- Không cần cài đặt thêm gì (pure HTML/CSS/JavaScript)
- Backend API (tùy chọn) - xem folder `backend-booking/`

## 📝 Lưu Ý

- Tất cả đường dẫn file dùng dấu "/" (không dùng "\")
- Sử dụng relative path: `./style.css`, `./script.js`
- Không sử dụng absolute path
- Hình ảnh (nếu có) đặt trong folder `images/`
- Font chữ và file khác đặt trong folder `assets/`

## 🐛 Troubleshooting

**Website không hiển thị đúng:**
- Kiểm tra đường dẫn file CSS và JS trong `index.html`
- Mở Console (F12) để xem lỗi
- Đảm bảo tất cả file trong cùng một folder

**Không kết nối được API:**
- Kiểm tra backend có đang chạy không
- Kiểm tra URL trong `script.js` có đúng không
- Kiểm tra CORS settings trên backend

**Lịch không hiển thị:**
- Kiểm tra JavaScript có được load không
- Mở Console để xem lỗi
- Thử refresh trang (Ctrl+F5)

## 📄 License

ISC

## 👤 Author

ALCV

---

**Chúc bạn sử dụng vui vẻ! 🎉**

