const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function insertDemoProducts() {
  try {
    // Get vendor ID (from demo users)
    const vendor = await prisma.user.findUnique({
      where: { email: 'vendor@example.com' }
    });

    if (!vendor) {
      console.log('Vendor not found. Please run insertDemoUser.js first.');
      return;
    }

    const vendorId = vendor.id;

    // Demo categories (assume they exist or create if needed)
    const categories = ['Laptops', 'Smartphones', 'Headphones', 'Cameras', 'Printers'];

    // Create or get categories
    const categoryIds = [];
    for (const catName of categories) {
      let category = await prisma.category.findUnique({
        where: { name: catName }
      });
      if (!category) {
        category = await prisma.category.create({
          data: { name: catName }
        });
      }
      categoryIds.push(category.id);
    }

    // Demo products
    // Create a merchant for the vendor
    const merchant = await prisma.merchant.create({
      data: {
        name: 'Demo Vendor Store',
        description: 'Demo store for testing products',
        email: 'vendor@example.com',
        phone: '+1234567890',
        address: '123 Demo Street, Demo City'
      }
    });

    const merchantId = merchant.id;

    const demoProducts = [
      {
        title: 'Dell XPS 13 Laptop',
        description: 'Ultra-thin laptop with Intel Core i7, 16GB RAM, 512GB SSD',
        price: 129999, // cents
        category: { connect: { id: categoryIds[0] } },
        inStock: 50,
        merchant: { connect: { id: merchantId } },
        manufacturer: 'Dell',
        mainImage: '/product_placeholder.jpg',
        slug: 'dell-xps-13'
      },
      {
        title: 'iPhone 15 Pro',
        description: 'Latest iPhone with A17 Pro chip, 6.1" display, 256GB storage',
        price: 99900,
        category: { connect: { id: categoryIds[1] } },
        inStock: 30,
        merchant: { connect: { id: merchantId } },
        manufacturer: 'Apple',
        mainImage: '/product_placeholder.jpg',
        slug: 'iphone-15-pro'
      },
      {
        title: 'Sony WH-1000XM5 Headphones',
        description: 'Noise-cancelling wireless headphones with 30-hour battery',
        price: 39999,
        category: { connect: { id: categoryIds[2] } },
        inStock: 100,
        merchant: { connect: { id: merchantId } },
        manufacturer: 'Sony',
        mainImage: '/product_placeholder.jpg',
        slug: 'sony-wh-1000xm5'
      },
      {
        title: 'Canon EOS R5 Camera',
        description: 'Mirrorless camera with 45MP sensor, 8K video',
        price: 389900,
        category: { connect: { id: categoryIds[3] } },
        inStock: 20,
        merchant: { connect: { id: merchantId } },
        manufacturer: 'Canon',
        mainImage: '/product_placeholder.jpg',
        slug: 'canon-eos-r5'
      },
      {
        title: 'HP LaserJet Printer',
        description: 'Wireless laser printer for home/office, 1200 dpi',
        price: 24999,
        category: { connect: { id: categoryIds[4] } },
        inStock: 75,
        merchant: { connect: { id: merchantId } },
        manufacturer: 'HP',
        mainImage: '/product_placeholder.jpg',
        slug: 'hp-laserjet'
      }
    ];

    for (const productData of demoProducts) {
      const existingProduct = await prisma.product.findUnique({
        where: { slug: productData.slug }
      });

      if (!existingProduct) {
        await prisma.product.create({
          data: productData
        });
        console.log(`Created product: ${productData.title}`);
      } else {
        console.log(`Product already exists: ${productData.title}`);
      }
    }

    console.log('Demo products inserted successfully!');
  } catch (error) {
    console.error('Error inserting demo products:', error);
  } finally {
    await prisma.$disconnect();
  }
}

insertDemoProducts();
