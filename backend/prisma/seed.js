const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const categories = [
  "Electronics",
  "Clothing",
  "Books",
  "Sports",
  "Home",
  "Beauty",
  "Toys",
  "Food"
];

async function main() {
  console.log("Starting seed...");

  const TOTAL_PRODUCTS = 200000;
  const BATCH_SIZE = 10000;

  for (let offset = 0; offset < TOTAL_PRODUCTS; offset += BATCH_SIZE) {
    const products = [];

    for (let i = 0; i < BATCH_SIZE; i++) {
      const num = offset + i + 1;

      products.push({
        name: `Product ${num}`,
        category:
          categories[Math.floor(Math.random() * categories.length)],
        price: Number((Math.random() * 1000).toFixed(2))
      });
    }

    await prisma.product.createMany({
      data: products
    });

    console.log(
      `Inserted ${Math.min(offset + BATCH_SIZE, TOTAL_PRODUCTS)} products`
    );
  }

  console.log("Finished seeding 200,000 products");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });