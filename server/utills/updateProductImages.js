const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function updateProductImages() {
  try {
    const products = await prisma.product.findMany();

    const updates = [
      { slug: 'dell-xps-13', mainImage: 'laptop 1.webp' },
      { slug: 'iphone-15-pro', mainImage: 'smart phone 1.png' },
      { slug: 'sony-wh-1000xm5', mainImage: 'headphones 1.png' },
      { slug: 'canon-eos-r5', mainImage: 'camera 1.png' },
      { slug: 'hp-laserjet', mainImage: 'printer 1.png' }
    ];

    for (const update of updates) {
      await prisma.product.updateMany({
        where: { slug: update.slug },
        data: { mainImage: update.mainImage }
      });
      console.log(`Updated image for ${update.slug}`);
    }

    console.log('Product images updated successfully!');
  } catch (error) {
    console.error('Error updating product images:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updateProductImages();
