"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("../products/products.service");
const COUPON_CODE = 'SOLE20';
const COUPON_RATE = 0.2;
let CartService = class CartService {
    constructor(products) {
        this.products = products;
    }
    tierRate(totalQty) {
        if (totalQty >= 5)
            return 0.15;
        if (totalQty >= 3)
            return 0.1;
        if (totalQty >= 2)
            return 0.05;
        return 0;
    }
    quote(dto) {
        let totalQty = 0;
        let subtotal = 0;
        for (const item of dto.items) {
            const product = this.products.findOne(item.id);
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
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], CartService);
//# sourceMappingURL=cart.service.js.map