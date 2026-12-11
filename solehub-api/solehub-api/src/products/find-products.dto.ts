import { IsIn, IsOptional, IsString } from 'class-validator';

// พารามิเตอร์ที่รับได้: /api/products?brand=Nike&q=วิ่ง&sort=low
export class FindProductsDto {
  @IsOptional() @IsString()
  brand?: string;

  @IsOptional() @IsString()
  q?: string;

  @IsOptional() @IsIn(['default', 'low', 'high', 'sale'])
  sort?: 'default' | 'low' | 'high' | 'sale';
}
