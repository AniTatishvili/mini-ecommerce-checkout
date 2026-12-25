import { prisma } from "../src/lib/prisma";

const products = [
  {
    id: "a0000000-0000-4000-8000-000000000001",
    name: "Wireless Headphones",
    description: "Wireless headphones with noise cancellation.",
    price: "89.99",
    stock: 15,
    imageUrl: "/products/headphones.jpg",
  },
  {
    id: "a0000000-0000-4000-8000-000000000002",
    name: "Mechanical Keyboard",
    description: "Mechanical keyboard with RGB lighting.",
    price: "129.99",
    stock: 10,
    imageUrl: "/products/keyboard.jpg",
  },
  {
    id: "a0000000-0000-4000-8000-000000000003",
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse.",
    price: "39.99",
    stock: 20,
    imageUrl: "/products/mouse.jpg",
  },
  {
    id: "a0000000-0000-4000-8000-000000000004",
    name: "Smart Watch",
    description: "Smart watch with fitness tracking.",
    price: "149.99",
    stock: 8,
    imageUrl: "/products/watch.jpg",
  },
  {
    id: "a0000000-0000-4000-8000-000000000005",
    name: "Portable Speaker",
    description: "Compact Bluetooth speaker.",
    price: "59.99",
    stock: 12,
    imageUrl: "/products/speaker.jpg",
  },
  {
    id: "a0000000-0000-4000-8000-000000000006",
    name: "USB-C Hub",
    description: "Multi-port USB-C adapter.",
    price: "49.99",
    stock: 0,
    imageUrl: "/products/usb-hub.jpg",
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: product,
    });
  }

  console.log("Products seeded successfully");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
