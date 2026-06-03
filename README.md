# Europe Travel Guide Web App

เว็บแอปแนะนำสถานที่ท่องเที่ยวต่างประเทศในทวีปยุโรป สร้างด้วย HTML, CSS, JavaScript, TypeScript, Node.js, React, PostgreSQL และ Supabase

## Features

- แสดงรายการสถานที่ท่องเที่ยวในยุโรป
- ค้นหาจากชื่อ เมือง ประเทศ หรือประเภท
- เพิ่มข้อมูลสถานที่ใหม่
- ลบข้อมูลสถานที่
- ดูตำแหน่งผ่าน Google Maps
- ใช้งานข้อมูลตัวอย่างได้ทันที ถ้ายังไม่ได้ตั้งค่า Supabase
- เชื่อมต่อ Supabase/PostgreSQL ได้ผ่าน environment variables

## Install

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

## Build

```bash
npm run build
```

มี alias สำหรับคำสั่งที่สะกดตามโจทย์:

```bash
npm run runbild
```

## Supabase Setup

1. สร้าง project ใน Supabase
2. เปิด SQL Editor แล้วรันไฟล์ `supabase/schema.sql`
3. คัดลอก `.env.example` เป็น `.env`
4. ใส่ค่า `VITE_SUPABASE_URL` และ `VITE_SUPABASE_ANON_KEY`
5. รัน `npm run dev`

ตารางหลักชื่อ `attractions` และใช้ PostgreSQL ผ่าน Supabase
