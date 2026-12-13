# Tong quan dat phong hop

Dashboard van hanh phong hop, cung cac man xem phong, dat phong va quan ly lich ca nhan.

## Chay ung dung

Can Node.js 22.13 tro len. Mo hai terminal trong thu muc `app/`.

Terminal 1 - API va SQLite:

```text
npm ci
npm run server
```

Terminal 2 - giao dien:

```text
npm run dev
```

Mo http://localhost:5190. API chay tai http://localhost:5191. Du lieu SQLite nam trong `app/server/data.db` va file nay khong duoc dua len Git.

## Bao toan du lieu

- Dashboard chi doc danh sach phong va lich dang hoat dong.
- Huy lich la huy mem; ban ghi cu duoc luu lai voi `cancelled_at`.
- Doi gio luu ban ghi cu va tao ban ghi thay the trong cung transaction.

## Tai lieu va bang chung

- Yeu cau va quyet dinh giao dien: `docs/design/README.md`
- So do du lieu/API/luong: `docs/design/`
- Nhat ky giao viec: `ai-log.md`
- Anh giao dien desktop va mobile: `evidence/`
