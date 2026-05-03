import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async getAll() {
    const products = await this.productsService.getAllProducts();
    return {
      success: true,
      data: products,
    };
  }

  @Get('search')
  async search(@Query('q') query: string) {
    const products = await this.productsService.searchProducts(query);
    return {
      success: true,
      data: products,
    };
  }

  @Get(':barcode')
  async getProduct(@Param('barcode') barcode: string) {
    const product = await this.productsService.getProductByBarcode(barcode);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return {
      success: true,
      data: product,
    };
  }

  @Post()
  async addProduct(@Body() data: any) {
    const product = await this.productsService.addProduct(data);
    return {
      success: true,
      data: product,
    };
  }

  @Put(':barcode')
  async updateProduct(@Param('barcode') barcode: string, @Body() data: any) {
    const product = await this.productsService.updateProduct(barcode, data);
    return {
      success: true,
      data: product,
    };
  }

  @Delete(':barcode')
  async deleteProduct(@Param('barcode') barcode: string) {
    await this.productsService.deleteProduct(barcode);
    return {
      success: true,
      message: 'Product deleted successfully',
    };
  }

  @Post('compare')
  async compareProducts(@Body('barcodes') barcodes: string[]) {
    const result = await this.productsService.compareProducts(barcodes);
    return result;
  }
}