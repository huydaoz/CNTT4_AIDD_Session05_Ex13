# Mo hinh du lieu

Dashboard doc hai bang hien co, khong ghi va khong can migration.

```mermaid
erDiagram
    ROOMS ||--o{ BOOKINGS : "duoc dat"
    ROOMS {
        integer id PK
        text name
        integer capacity
    }
    BOOKINGS {
        integer id PK
        integer room_id FK
        text owner
        text title
        text date
        text start_time
        text end_time
        text cancelled_at "NULL neu dang hoat dong"
    }
```

## Cach tinh

- Chi su dung booking co `cancelled_at IS NULL`, thong qua API danh sach hien tai.
- Thoi luong booking = `endTime - startTime`; cong theo `roomId` trong khoang 7 ngay tu ngay hien tai.
- Booking hom nay so sanh `date` voi ngay theo gio may tram.
- Dang dien ra khi `date` la hom nay va `startTime <= gio hien tai < endTime`.
- Lich sap toi la lich co thoi diem bat dau lon hon thoi diem hien tai, sap tang dan.

`cancelled_at` la dau vet huy mem. Khi doi gio, server danh dau ban ghi cu la huy va tao ban ghi thay the trong mot transaction; khong duoc thay the bang thao tac xoa/cap nhat mat dau vet.
