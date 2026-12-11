import { Injectable, NotFoundException } from '@nestjs/common';
import { PRODUCTS } from './products.data';
import { Product } from './product.interface';
import { FindProductsDto } from './find-products.dto';

@Injectable()
export class ProductsService {
  // ค้นหา + กรองแบรนด์ + เรียงลำดับ
  findAll(query: FindProductsDto): Product[] {
    const { brand, q = '', sort = 'default' } = query;

    const list = PRODUCTS.filter((p) => {
      const matchBrand = !brand || p.brand === brand;
      const matchText = `${p.brand} ${p.name}`.toLowerCase().includes(q.toLowerCase());
      return matchBrand && matchText;
    });

    const salePercent = (p: Product) => 1 - p.price / p.oldPrice;
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'sale') list.sort((a, b) => salePercent(b) - salePercent(a));
    return list;
  }

  findOne(id: number): Product {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) throw new NotFoundException(`ไม่พบสินค้า id ${id}`);
    return product;
  }
}
