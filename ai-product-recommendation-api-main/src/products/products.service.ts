import { Injectable, OnModuleInit, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    // Seed handled by prisma/seed.ts
  }

  async getAllProducts() {
    return await this.prisma.product.findMany();
  }

  async searchProducts(query: string) {
    return await this.prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { brand: { contains: query, mode: 'insensitive' } },
          { barcode: { contains: query, mode: 'insensitive' } },
        ],
      },
    });
  }

  async getProductByBarcode(barcode: string) {
    return await this.prisma.product.findUnique({
      where: { barcode },
    });
  }

  async addProduct(data: any) {
    return await this.prisma.product.create({
      data: {
        ...data,
      },
    });
  }

  async updateProduct(barcode: string, data: any) {
    return await this.prisma.product.update({
      where: { barcode },
      data: {
        ...data,
      },
    });
  }

  async deleteProduct(barcode: string) {
    await this.prisma.product.delete({
      where: { barcode },
    });
    return { message: 'Product deleted successfully' };
  }

  async compareProducts(barcodes: string[]) {
    const products = await this.prisma.product.findMany({
      where: {
        barcode: { in: barcodes },
      },
    });

    // Simple placeholder recommendation since price/rating are removed
    return {
      success: true,
      data: products,
      recommendation: `Comparing ${products.length} products. All of them are good options from the brands: ${products.map(p => p.brand).join(', ')}.`,
    };
  }
}