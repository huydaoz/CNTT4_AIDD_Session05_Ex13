# Nhat ky giao viec AI

## 1. Loi giao da dung

| Lan | Loi giao (chep nguyen van) | Agent tra ve gi | Ban kiem the nao |
|---|---|---|---|
| 1 | Dung man Tong quan dat phong hop theo `docs/design/README.md`, `docs/design/dashboard-tong-quan.svg`, `docs/design/api.md`, `docs/design/data-model.md`, `docs/design/data-flow.md` va `AGENTS.md`. Chi dung tai lieu va ma trong thu muc du an nay. Giu cac man hien co, khong sua API/schema/du lieu. Dashboard chi doc `/api/rooms` va `/api/bookings`; hien thi KPI hom nay, thoi luong dat theo phong trong 7 ngay va lich sap toi. Xu ly ro dang tai, loi, rong; responsive. Chay `npm run build` trong `app/` va bao cao file da sua cung ket qua. | Them `Dashboard.jsx`; cap nhat `main.jsx` va `styles.css`. `npm run build` thanh cong. | Build thanh cong; mo app, xac nhan API va cac man Phong hop van hoat dong; xem dashboard tren desktop va man hinh 390px. |

## 2. Mot cho agent lam lech hoac lam thieu

- Khong thay cho lech can sua.
- Phat hien bang cach nao: doi chieu dashboard voi phac thao, kiem tra KPI/lich tren du lieu seed, va thu giao dien o desktop va man hinh nho.
- Da xu ly va kiem lai ra sao: khong can sua them; `npm run build` thanh cong va dieu huong Phong hop van hoat dong.
