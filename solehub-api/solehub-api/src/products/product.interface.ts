export interface Product {
  id: number;
  brand: string;
  name: string;
  price: number;      // ราคาขาย
  oldPrice: number;   // ราคาก่อนลด
  shape: 'low' | 'high';   // ทรงรองเท้า (ใช้วาดรูป)
  bg: string;         // สีพื้นหลังการ์ด
  colors: { main: string; accent: string; toe: string; sole: string };
  image: string;      // พาธรูปจริง (เว้นว่าง = ใช้ภาพวาด)
}
