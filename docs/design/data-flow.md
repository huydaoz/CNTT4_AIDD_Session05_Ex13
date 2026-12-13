# Luong du lieu

```mermaid
flowchart LR
    UI["Man Tong quan"] -->|GET /api/rooms| API["Vite proxy / Node API"]
    UI -->|GET /api/bookings| API
    API --> DB[("SQLite: rooms + bookings")]
    DB -->|phong va lich dang hoat dong| API
    API -->|JSON| UI
    UI --> CALC["Tinh KPI, gio dat theo phong, lich sap toi"]
    CALC --> VIEW["Hien thi dashboard"]
    NOTE["Dashboard chi doc; khong sua DB"] -.-> UI
```

Tai trang, giao dien lay danh sach phong va booking tong the. Chi khi ca hai ket qua hop le moi tinh va hien dashboard. Trang thai tai, loi va khong co du lieu duoc xu ly rieng. Cac thao tac tao/huy/doi gio tiep tuc di qua cac man hien huu, khong thuoc luong dashboard.
