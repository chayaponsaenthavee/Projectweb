import { Body, Controller, Post } from '@nestjs/common';
import { CartService } from './cart.service';
import { QuoteDto } from './dto/quote.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cart: CartService) {}

  // POST /api/cart/quote
  @Post('quote')
  quote(@Body() dto: QuoteDto) {
    return this.cart.quote(dto);
  }
}
