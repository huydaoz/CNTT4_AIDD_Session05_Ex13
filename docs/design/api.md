# Hop dong API

Dashboard chi goi cac endpoint doc da co. Khong can thay doi server.

| Method | Duong dan | Du lieu su dung | Muc dich |
|---|---|---|---|
| GET | `/api/rooms` | `id`, `name`, `capacity` | Dem phong va tao nhom thong ke theo phong |
| GET | `/api/bookings` | `id`, `roomId`, `roomName`, `owner`, `title`, `date`, `startTime`, `endTime` | Tinh KPI, gio su dung va lich sap toi |

`GET /api/bookings` chi tra lich dang hoat dong; khong truyen `owner` de nhan du lieu tong the. Server tra JSON. Loi HTTP hoac loi mang phai duoc hien ro tren giao dien, khong duoc thay bang so lieu mac dinh.

Dashboard khong goi `POST /api/bookings` hay cac endpoint `PATCH`; khong phat sinh thay doi du lieu.
