import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app";
import { prisma } from "../src/lib/prisma";

const PRODUCT_ID = "a0000000-0000-4000-8000-000000000001";
const KEYBOARD_ID = "a0000000-0000-4000-8000-000000000002";
const USB_HUB_ID = "a0000000-0000-4000-8000-000000000006";
const NONEXISTENT_ID = "a0000000-0000-4000-8000-000000000099";

describe("Orders API", () => {
  beforeEach(async () => {
    const database = await prisma.$queryRaw<
      { current_database: string }[]
    >`SELECT current_database()`;

    if (database[0]?.current_database !== "ecommerce_test") {
      throw new Error("Incorrect test database");
    }

    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();

    await prisma.product.update({
      where: { id: PRODUCT_ID },
      data: { stock: 15 },
    });

    await prisma.product.update({
      where: { id: KEYBOARD_ID },
      data: { stock: 10 },
    });

    await prisma.product.update({
      where: { id: USB_HUB_ID },
      data: { stock: 0 },
    });
  });

  it("should create an order successfully", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 2 }],
      });

    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.status).toBe("CONFIRMED");
    expect(response.body.items).toHaveLength(1);
  });

  it("should calculate the correct total", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 2 }],
      });

    expect(response.status).toBe(201);
    expect(response.body.subtotal).toBe("179.98");
    expect(response.body.total).toBe("179.98");
  });

  it("should decrease product stock", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 3 }],
      });

    expect(response.status).toBe(201);

    const product = await prisma.product.findUniqueOrThrow({
      where: { id: PRODUCT_ID },
    });

    expect(product.stock).toBe(12);
  });

  it("should reject an empty cart", async () => {
    const response = await request(app).post("/api/orders").send({ items: [] });

    expect(response.status).toBe(400);
  });

  it("should reject insufficient stock", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 100 }],
      });

    expect(response.status).toBe(409);
  });

  it("should reject negative quantity", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: -1 }],
      });

    expect(response.status).toBe(400);
  });

  it("should reject zero quantity", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 0 }],
      });

    expect(response.status).toBe(400);
  });

  it("should reject duplicate products", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [
          { productId: PRODUCT_ID, quantity: 1 },
          { productId: PRODUCT_ID, quantity: 2 },
        ],
      });

    expect(response.status).toBe(400);
  });

  it("should reject an invalid product ID", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: "invalid-id", quantity: 1 }],
      });

    expect(response.status).toBe(400);
  });

  it("should reject a nonexistent product", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: NONEXISTENT_ID, quantity: 1 }],
      });

    expect(response.status).toBe(404);
  });

  it("should create an order with multiple products", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [
          { productId: PRODUCT_ID, quantity: 2 },
          { productId: KEYBOARD_ID, quantity: 1 },
        ],
      });

    expect(response.status).toBe(201);
    expect(response.body.items).toHaveLength(2);
    expect(response.body.total).toBe("309.97");
  });

  it("should persist order and order items", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 2 }],
      });

    expect(response.status).toBe(201);

    const order = await prisma.order.findUniqueOrThrow({
      where: { id: response.body.id },
      include: { items: true },
    });

    expect(order.status).toBe("CONFIRMED");
    expect(order.total.toString()).toBe("179.98");
    expect(order.items).toHaveLength(1);
    expect(order.items[0].productId).toBe(PRODUCT_ID);
    expect(order.items[0].quantity).toBe(2);
    expect(order.items[0].unitPrice.toString()).toBe("89.99");
  });

  it("should return an order by ID", async () => {
    const createdOrder = await request(app)
      .post("/api/orders")
      .send({
        items: [{ productId: PRODUCT_ID, quantity: 1 }],
      });

    expect(createdOrder.status).toBe(201);

    const response = await request(app).get(
      `/api/orders/${createdOrder.body.id}`,
    );

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(createdOrder.body.id);
    expect(response.body.items).toHaveLength(1);
  });

  it("should roll back stock changes when an order fails", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        items: [
          { productId: PRODUCT_ID, quantity: 2 },
          { productId: USB_HUB_ID, quantity: 1 },
        ],
      });

    expect(response.status).toBe(409);

    const product = await prisma.product.findUniqueOrThrow({
      where: { id: PRODUCT_ID },
    });

    expect(product.stock).toBe(15);
    expect(await prisma.order.count()).toBe(0);
    expect(await prisma.orderItem.count()).toBe(0);
  });

  it("should prevent overselling during concurrent orders", async () => {
    await prisma.product.update({
      where: { id: PRODUCT_ID },
      data: { stock: 1 },
    });

    const payload = {
      items: [{ productId: PRODUCT_ID, quantity: 1 }],
    };

    const responses = await Promise.all([
      request(app).post("/api/orders").send(payload),
      request(app).post("/api/orders").send(payload),
    ]);

    const statuses = responses
      .map((response) => response.status)
      .sort((a, b) => a - b);

    expect(statuses).toEqual([201, 409]);

    const product = await prisma.product.findUniqueOrThrow({
      where: { id: PRODUCT_ID },
    });

    expect(product.stock).toBe(0);
    expect(await prisma.order.count()).toBe(1);
    expect(await prisma.orderItem.count()).toBe(1);
  });
});
