const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function insertDemoUser() {
  // Admin user
  const adminHashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: {
      email: "admin@example.com",
    },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
      password: adminHashedPassword,
      role: "ADMIN",
    },
  });

  // Vendor user
  const vendorHashedPassword = await bcrypt.hash("vendor123", 10);
  await prisma.user.upsert({
    where: {
      email: "vendor@example.com",
    },
    update: {},
    create: {
      name: "Vendor User",
      email: "vendor@example.com",
      password: vendorHashedPassword,
      role: "VENDOR",
    },
  });

  // Customer user
  const customerHashedPassword = await bcrypt.hash("customer123", 10);
  await prisma.user.upsert({
    where: {
      email: "customer@example.com",
    },
    update: {},
    create: {
      name: "Customer User",
      email: "customer@example.com",
      password: customerHashedPassword,
      role: "CUSTOMER",
    },
  });

  console.log("Demo users inserted successfully!");
  console.log("Admin: admin@example.com / admin123");
  console.log("Vendor: vendor@example.com / vendor123");
  console.log("Customer: customer@example.com / customer123");
}

insertDemoUser()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
