# Huong dan cho agent

## Muc tieu

Xay dung man Tong quan dat phong hop cho nguoi dieu phoi van hanh. Hien thi tinh hinh su dung phong va cac lich sap toi de ho chon phong, gio hop phu hop.

## Nguon thong tin va thiet ke

- Chi dua vao ma nguon va tai lieu trong thu muc du an nay; khong can truy cap tai lieu ben ngoai.
- Yeu cau va quyet dinh thiet ke nam trong `docs/design/README.md`.
- Anh phuong an da chon: `docs/design/dashboard-tong-quan.svg`.
- API, mo hinh du lieu va luong du lieu nam trong `docs/design/api.md`, `docs/design/data-model.md`, `docs/design/data-flow.md`.
- Giu nguyen cac man dat phong, danh sach phong va lich cua toi dang co.

## Quy tac bat buoc

- Dashboard chi doc API; khong sua hoac xoa lich khi tinh toan so lieu.
- Khong lam mat thong tin: huy lich phai tiep tuc la huy mem (`cancelled_at`), doi gio phai giu ban ghi cu va tao ban ghi moi trong cung giao dich.
- Khong thay doi schema, seed, hoac cac API ghi neu khong duoc yeu cau.
- Tinh toan so lieu tong quan tu `/api/rooms` va `/api/bookings`; lo dien trang thai dang tai, loi va rong ro rang.
- Khong them thu vien moi neu khong can thiet.

## Kiem tra

Trong `app/`, chay `npm run build`. Kiem tra responsive va bao toan chuc nang hien co.
