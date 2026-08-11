import mongoose from 'mongoose';
import User from '../models/User.ts';
import Category from '../models/Category.ts';
import Product from '../models/Product.ts';
import Order from '../models/Order.ts';
import OrderItem from '../models/OrderItem.ts';
import AuditLog from '../models/AuditLog.ts';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is not set in the environment');
}

const CATEGORY_SEED = [
  { name: 'Electronics', slug: 'electronics', description: 'Smart devices and gadgets' },
  { name: 'Home Essentials', slug: 'home-essentials', description: 'Practical home items' },
  { name: 'Apparel', slug: 'apparel', description: 'Everyday clothing and accessories' },
  { name: 'Books', slug: 'books', description: 'Reading and study materials' },
  { name: 'Beauty', slug: 'beauty', description: 'Cosmetics and personal care' },
  { name: 'Sports', slug: 'sports', description: 'Fitness and outdoor essentials' },
];

const PRODUCT_NAMES = [
  'Wireless Headphones',
  'Desk Lamp',
  'Leather Backpack',
  'Notebook Pro',
  'Hydration Bottle',
  'Running Shoes',
  'Face Serum',
  'Yoga Mat',
  'Coffee Grinder',
  'Bluetooth Speaker',
  'Desk Organizer',
  'Plain Tee',
  'Thermal Flask',
  'Wall Clock',
  'Travel Pillow',
  'Scented Candle',
  'Portable Charger',
  'Graphic Novel',
  'Daily Planner',
  'Sunglasses',
  'Pressure Cooker',
  'Hoodie',
  'Keyboard',
  'Sleep Mask',
  'Baseball Cap',
  'Rice Cooker',
  'Gaming Mouse',
  'Tea Sampler',
  'Storage Basket',
  'Fitness Tracker',
  'Hand Cream',
  'Linen Shirt',
  'Ceramic Mug',
  'Smart Watch',
  'Cookbook',
  'Mini Fan',
  'Belt',
  'Power Bank',
  'Air Fryer',
  'Standing Desk',
];

const USER_SEED = [
  { name: 'Admin User', email: 'admin@shop.local', password: 'hashed-admin-password', role: 'admin' },
  { name: 'Staff User', email: 'staff@shop.local', password: 'hashed-staff-password', role: 'staff' },
  { name: 'Customer User', email: 'customer@shop.local', password: 'hashed-customer-password', role: 'customer' },
];

const ORDER_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function amountInPaise(value) {
  return Math.round(value * 100);
}

function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('MongoDB connected for seeding');

  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    OrderItem.deleteMany({}),
    AuditLog.deleteMany({}),
  ]);

  const [createdCategories, createdUsers] = await Promise.all([
    Category.insertMany(CATEGORY_SEED),
    User.insertMany(USER_SEED),
  ]);

  const createdProducts = await Product.insertMany(
    PRODUCT_NAMES.map((name, index) => ({
      name,
      description: `${name} with premium finish and reliable inventory stock`,
      price: amountInPaise(149 + ((index * 47) % 990)),
      stock: randomInt(8, 120),
      category: createdCategories[index % createdCategories.length]._id,
      images: [`https://picsum.photos/seed/${encodeURIComponent(name)}/600/400`],
      isActive: true,
    }))
  );

  const insertedOrders = [];
  const orderItemsToInsert = [];

  for (let orderIndex = 0; orderIndex < 30; orderIndex += 1) {
    const itemCount = randomInt(1, 4);
    const items = [];
    let totalAmount = 0;

    for (let itemIndex = 0; itemIndex < itemCount; itemIndex += 1) {
      const product = createdProducts[randomInt(0, createdProducts.length - 1)];
      const quantity = randomInt(1, 3);
      const linePrice = product.price;

      totalAmount += linePrice * quantity;
      items.push({
        product: product._id,
        quantity,
        price: linePrice,
      });
    }

    const createdAt = daysAgo(randomInt(1, 90));
    const orderRecord = await Order.create({
      user: createdUsers[orderIndex % createdUsers.length]._id,
      status: ORDER_STATUSES[randomInt(0, ORDER_STATUSES.length - 1)],
      totalAmount,
      shippingAddress: {
        street: `${randomInt(1, 999)} Market Street`,
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: `${randomInt(560001, 560999)}`,
      },
      createdAt,
      updatedAt: createdAt,
    });

    insertedOrders.push(orderRecord);

    items.forEach((item) => {
      orderItemsToInsert.push({
        order: orderRecord._id,
        product: item.product,
        quantity: item.quantity,
        price: item.price,
      });
    });
  }

  await OrderItem.insertMany(orderItemsToInsert);

  const auditLogsToInsert = insertedOrders.map((order, index) => ({
    action: 'seed',
    entity: 'order',
    entityId: order._id,
    actor: createdUsers[0]._id,
    details: {
      seedBatch: index + 1,
      seededAt: daysAgo(index % 90).toISOString(),
    },
  }));

  await AuditLog.insertMany(auditLogsToInsert);

  console.log(
    `Seeded ${createdCategories.length} categories, ${createdProducts.length} products, ${createdUsers.length} users, ${insertedOrders.length} orders, ${orderItemsToInsert.length} order items, and ${auditLogsToInsert.length} audit logs.`
  );
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
