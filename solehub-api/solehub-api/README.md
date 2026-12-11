# SoleHub – ร้านรองเท้า (NestJS + HTML/CSS/JS)

โปรเจกต์ตัวอย่าง: หลังบ้านเขียนด้วย **NestJS (TypeScript)** หน้าบ้านเป็น HTML/CSS/JavaScript ไฟล์เดียว
ข้อมูลสินค้า ราคา ส่วนลด และโค้ดส่วนลดอยู่ที่เซิร์ฟเวอร์ หน้าเว็บเรียกผ่าน API

## วิธีรัน
1. ติดตั้ง Node.js เวอร์ชัน 18 ขึ้นไป
2. เปิดเทอร์มินัลในโฟลเดอร์นี้ แล้วรัน
   ```
   npm install
   npm run start
   ```
3. เปิดเบราว์เซอร์ที่ http://localhost:3000

(ระหว่างแก้โค้ดใช้ `npm run start:dev` เซิร์ฟเวอร์จะรีสตาร์ตเองเมื่อแก้ไฟล์)

## โครงสร้างโฟลเดอร์
```
public/index.html            หน้าเว็บ (HTML + CSS + JS ในไฟล์เดียว)
src/main.ts                  จุดเริ่มโปรแกรม ตั้งค่า prefix /api, ValidationPipe, เสิร์ฟหน้าเว็บ
src/app.module.ts            โมดูลหลัก รวม Products + Cart
src/products/                โมดูลสินค้า
  products.data.ts           ข้อมูลสินค้า (แก้ชื่อรุ่น/ราคาที่นี่)
  products.controller.ts     GET /api/products, GET /api/products/:id
  products.service.ts        ตรรกะค้นหา กรองแบรนด์ เรียงลำดับ
  find-products.dto.ts       ตรวจพารามิเตอร์ brand, q, sort
src/cart/                    โมดูลตะกร้า
  cart.controller.ts         POST /api/cart/quote
  cart.service.ts            คำนวณราคา ส่วนลดซื้อหลายคู่ และโค้ด SOLE20
  dto/quote.dto.ts           ตรวจข้อมูลที่หน้าเว็บส่งมา
```

## API
| Method | URL | หน้าที่ |
|---|---|---|
| GET | `/api/products?brand=Nike&q=วิ่ง&sort=low` | รายการสินค้า (sort: default, low, high, sale) |
| GET | `/api/products/3` | สินค้าตาม id |
| POST | `/api/cart/quote` | คำนวณราคา body: `{ "items": [{ "id": 1, "qty": 2 }], "coupon": "SOLE20" }` |

## ใส่รูปรองเท้าจริง
วางรูปไว้ใน `public/images/` แล้วใส่พาธในช่อง `image` ของสินค้าใน `src/products/products.data.ts`
เช่น `image: '/images/nike-run.jpg'` (ถ้าเว้นว่างจะใช้ภาพวาดแทน)

> ชื่อรุ่น ราคา และรีวิวเป็นข้อมูลสมมติ ไม่ใช่ข้อมูลจริงของแบรนด์
