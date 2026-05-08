# Gorilla / Rhino Portal

หน้ากลางสำหรับเข้าใช้งาน Gorilla Resort และ Rhino Camping ผ่าน LINE LIFF

## Development

```bash
npm install
npm run dev -- -p 3002
```

เปิดที่ `http://localhost:3002`

## Environment Variables

```env
NEXT_PUBLIC_LIFF_ID=
NEXT_PUBLIC_ADMIN_LINE_USER_IDS=
NEXT_PUBLIC_GORILLA_URL=https://gorilla-resort.vercel.app
NEXT_PUBLIC_RHINO_URL=https://rhino-camp.vercel.app/booking
NEXT_PUBLIC_USE_DEV_LINE=false
NEXT_PUBLIC_ENABLE_DEV_LINE_PROFILE=false
NEXT_PUBLIC_DEV_LINE_USER_ID=demo-line-user-001
NEXT_PUBLIC_DEV_LINE_DISPLAY_NAME=LINE User
NEXT_PUBLIC_DEV_LINE_PICTURE_URL=
```

ถ้าต้องการให้กดจากหน้ากลางแล้วไป Gorilla/Rhino โดยไม่ต้องล็อกอินซ้ำ ควรตั้งให้ทั้ง 3 เว็บใช้ LINE Login channel/LIFF config เดียวกัน หรืออย่างน้อยอยู่ใน provider/channel เดียวกันและใช้ LIFF endpoint ให้ตรงกับโดเมนที่ deploy จริง
