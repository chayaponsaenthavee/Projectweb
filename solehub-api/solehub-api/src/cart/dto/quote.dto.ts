import { Type } from 'class-transformer';
import { IsArray, IsInt, IsOptional, IsString, Min, ValidateNested } from 'class-validator';

export class QuoteItemDto {
  @IsInt() id: number;            // รหัสสินค้า
  @IsInt() @Min(1) qty: number;   // จำนวนคู่
}

// ข้อมูลที่หน้าเว็บส่งมาขอคำนวณราคา
export class QuoteDto {
  @IsArray() @ValidateNested({ each: true }) @Type(() => QuoteItemDto)
  items: QuoteItemDto[];

  @IsOptional() @IsString()
  coupon?: string;
}
