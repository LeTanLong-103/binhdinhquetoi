# Bình Định – Miền Đất Võ | The Land of Culture & Nature

Website quảng bá du lịch, văn hóa, lịch sử và con người tỉnh Bình Định (Việt Nam) xây dựng bằng **React, Vite, Tailwind CSS, Three.js, React Three Fiber, GSAP, Framer Motion và Lucide Icons**.

## 1. Tính năng nổi bật

- **Hero Section 3D**: Ảnh nền toàn màn hình vịnh Quy Nhơn kết hợp hiệu ứng Parallax theo chuột, sóng biển 3D thời gian thực, ánh nắng mặt trời, mây trôi, hạt bụi ánh sáng và quả địa cầu 3D xoay tương tác định vị Bình Định (`13.78°N, 109.22°E`).
- **Khám phá Danh lam thắng cảnh**: 6 địa danh biểu tượng (Kỳ Co, Eo Gió, Ghềnh Ráng Tiên Sa, Hòn Khô, Cù Lao Xanh, Đồi cát Phương Mai) với thẻ nổi 3D, hiệu ứng Hover nghiêng và modal chi tiết.
- **Văn hóa & Lịch sử**: Timeline cuộn trang ScrollTrigger giới thiệu Văn hóa Chăm, Tháp Bánh Ít, Tháp Đôi, Di sản Tây Sơn, Quang Trung – Nguyễn Huệ, Võ cổ truyền Bình Định và Nghệ thuật Tuồng.
- **Ẩm thực Bình Định**: Gallery 3D tương tác (Bánh xèo tôm nhảy, Bún chả cá Quy Nhơn, Nem chợ Huyện, Bánh ít lá gai, Tré Bình Định, Rượu Bàu Đá).
- **Con người & Cuộc sống**: Làng chài Nhơn Lý, ngư dân miền biển, Lễ hội Cầu Ngư và hoàng hôn Đầm Thị Nại.
- **Bản đồ Du lịch 3D (WGS-84)**: Mô hình địa hình Bình Định 3D dựng theo tọa độ địa lý thực tế (đầm Thị Nại, bán đảo Phương Mai, Hòn Khô, Cù Lao Xanh, Tây Sơn), có Marker 3D nhấn vào xem thông tin, phóng to, thu nhỏ, xoay 360° và lọc danh mục.
- **Thư viện Hình ảnh Masonry 3D**: Hiệu ứng nghiêng theo con trỏ chuột và Lightbox toàn màn hình hỗ trợ phím mũi tên / `Esc`.
- **Tối ưu thiết bị yếu**: Tự động nhận diện năng lực WebGL & cho phép chuyển đổi linh hoạt giữa chế độ **3D** và **Chế độ nhẹ (2D SVG & CSS)** ngay trên thanh điều hướng.

## 2. Yêu cầu môi trường

- **Node.js** phiên bản `18.x` hoặc `20.x` LTS trở lên ([nodejs.org](https://nodejs.org/))
- **VS Code** ([code.visualstudio.com](https://code.visualstudio.com/))

## 3. Hướng dẫn cài đặt & chạy bằng VS Code

1. Mở **VS Code** → chọn `File` → `Open Folder...` → mở thư mục `binh-dinh-tourism`.
2. Mở Terminal tích hợp trong VS Code bằng tổ hợp phím `Ctrl + ~` (hoặc `Terminal` → `New Terminal`).
3. Cài đặt toàn bộ thư viện:
   ```bash
   npm install
   ```
4. Chạy server phát triển (Development):
   ```bash
   npm run dev
   ```
5. Nhấn `Ctrl + Click` vào đường dẫn `http://localhost:5173` hiện trên Terminal để mở website trên trình duyệt.
6. Khi muốn đóng gói bản chính thức tối ưu SEO & tốc độ tải:
   ```bash
   npm run build
   npm run preview
   ```
