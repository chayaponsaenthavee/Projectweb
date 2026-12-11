import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { QuoteDto } from './dto/quote.dto';

const COUPON_CODE = 'SOLE20';   // โค้ดส่วนลด
const COUPON_RATE = 0.2;        // ลด 20%

@Injectable()
export class CartService {
  constructor(private readonly products: ProductsService) {}

  // ส่วนลดซื้อหลายคู่: 2 คู่ลด 5%, 3-4 คู่ลด 10%, 5 คู่ขึ้นไปลด 15%
  private tierRate(totalQty: number): number {
    if (totalQty >= 5) return 0.15;
    if (totalQty >= 3) return 0.1;
    if (totalQty >= 2) return 0.05;
    return 0;
  }

  // คำนวณราคาที่เซิร์ฟเวอร์ (ราคามาจากข้อมูลในระบบ ไม่เชื่อราคาที่หน้าเว็บส่งมา)
  quote(dto: QuoteDto) {
    let totalQty = 0;
    let subtotal = 0;
    for (const item of dto.items) {
      const product = this.products.findOne(item.id);   // ไม่พบสินค้า = 404
      totalQty += item.qty;
      subtotal += product.price * item.qty;
    }

    const tierDiscount = subtotal * this.tierRate(totalQty);
    const afterTier = subtotal - tierDiscount;

    const couponValid = (dto.coupon ?? '').trim().toUpperCase() === COUPON_CODE;
    const couponDiscount = couponValid ? afterTier * COUPON_RATE : 0;

    return {
      totalQty,
      subtotal,
      tierDiscount,
      couponDiscount,
      couponValid,
      total: afterTier - couponDiscount,
    };
  }
}
