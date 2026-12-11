"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const products_data_1 = require("./products.data");
let ProductsService = class ProductsService {
    findAll(query) {
        const { brand, q = '', sort = 'default' } = query;
        const list = products_data_1.PRODUCTS.filter((p) => {
            const matchBrand = !brand || p.brand === brand;
            const matchText = `${p.brand} ${p.name}`.toLowerCase().includes(q.toLowerCase());
            return matchBrand && matchText;
        });
        const salePercent = (p) => 1 - p.price / p.oldPrice;
        if (sort === 'low')
            list.sort((a, b) => a.price - b.price);
        if (sort === 'high')
            list.sort((a, b) => b.price - a.price);
        if (sort === 'sale')
            list.sort((a, b) => salePercent(b) - salePercent(a));
        return list;
    }
    findOne(id) {
        const product = products_data_1.PRODUCTS.find((p) => p.id === id);
        if (!product)
            throw new common_1.NotFoundException(`ไม่พบสินค้า id ${id}`);
        return product;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
//# sourceMappingURL=products.service.js.map