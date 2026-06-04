import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import connectDB from './config/db';
import { Category } from './modules/categories/category.model';
import { Product } from './modules/products/product.model';

const categories = [
  {
    name: 'Dresses',
    slug: 'dresses',
    description: 'Elegant dresses for every occasion',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    displayOrder: 1,
    isActive: true,
  },
  {
    name: 'Tops',
    slug: 'tops',
    description: 'Stylish tops and blouses',
    imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600',
    displayOrder: 2,
    isActive: true,
  },
  {
    name: 'Outerwear',
    slug: 'outerwear',
    description: 'Coats, jackets and blazers',
    imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600',
    displayOrder: 3,
    isActive: true,
  },
  {
    name: 'Bottoms',
    slug: 'bottoms',
    description: 'Trousers, skirts and shorts',
    imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&q=80&w=600',
    displayOrder: 4,
    isActive: true,
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Bags, scarves and jewelry',
    imageUrl: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=600',
    displayOrder: 5,
    isActive: true,
  },
];

const seed = async () => {
  await connectDB();

  // Clear existing data
  await Category.deleteMany({});
  await Product.deleteMany({});
  console.log('Cleared existing data');

  // Seed Categories
  const savedCategories = await Category.insertMany(categories);
  console.log(`Seeded ${savedCategories.length} categories`);

  const catMap: Record<string, mongoose.Types.ObjectId> = {};
  savedCategories.forEach((c) => {
    catMap[c.slug] = c._id as mongoose.Types.ObjectId;
  });

  // Seed Products
  const products = [
    // --- DRESSES ---
    {
      name: 'Silk Slip Dress',
      slug: 'silk-slip-dress',
      shortDescription: 'Luxurious silk slip dress with adjustable straps',
      description: 'Crafted from 100% mulberry silk, this slip dress features a flattering bias cut that drapes beautifully. Perfect for evening events or dressed down with sneakers.',
      categoryId: catMap['dresses'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      isSale: false,
      averageRating: 4.8,
      reviewCount: 124,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', altText: 'Silk Slip Dress front', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Silk Slip Dress back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'SSD-BLK-XS', price: 159, salePrice: undefined, status: 'ACTIVE', attributes: { size: 'XS', color: 'Black' }, imageUrls: [], inventory: { quantity: 25, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'SSD-BLK-S', price: 159, status: 'ACTIVE', attributes: { size: 'S', color: 'Black' }, imageUrls: [], inventory: { quantity: 40, reservedQuantity: 2, lowStockThreshold: 5 } },
        { sku: 'SSD-BLK-M', price: 159, status: 'ACTIVE', attributes: { size: 'M', color: 'Black' }, imageUrls: [], inventory: { quantity: 35, reservedQuantity: 1, lowStockThreshold: 5 } },
        { sku: 'SSD-BLK-L', price: 159, status: 'ACTIVE', attributes: { size: 'L', color: 'Black' }, imageUrls: [], inventory: { quantity: 20, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Floral Wrap Midi Dress',
      slug: 'floral-wrap-midi-dress',
      shortDescription: 'Romantic floral wrap dress in midi length',
      categoryId: catMap['dresses'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.5,
      reviewCount: 67,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600', altText: 'Floral Wrap Dress', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', altText: 'Floral Wrap Dress side', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'FWD-FLR-S', price: 189, status: 'ACTIVE', attributes: { size: 'S', color: 'Floral Print' }, imageUrls: [], inventory: { quantity: 30, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'FWD-FLR-M', price: 189, status: 'ACTIVE', attributes: { size: 'M', color: 'Floral Print' }, imageUrls: [], inventory: { quantity: 28, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'FWD-FLR-L', price: 189, status: 'ACTIVE', attributes: { size: 'L', color: 'Floral Print' }, imageUrls: [], inventory: { quantity: 15, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Satin Evening Gown',
      slug: 'satin-evening-gown',
      shortDescription: 'Floor-length satin gown with side slit',
      categoryId: catMap['dresses'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: false,
      isSale: true,
      averageRating: 4.9,
      reviewCount: 42,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=600', altText: 'Satin Evening Gown', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', altText: 'Satin Evening Gown back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'SEG-CHM-S', price: 299, salePrice: 249, status: 'ACTIVE', attributes: { size: 'S', color: 'Champagne' }, imageUrls: [], inventory: { quantity: 12, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'SEG-CHM-M', price: 299, salePrice: 249, status: 'ACTIVE', attributes: { size: 'M', color: 'Champagne' }, imageUrls: [], inventory: { quantity: 8, reservedQuantity: 0, lowStockThreshold: 3 } },
      ],
    },

    // --- TOPS ---
    {
      name: 'Linen Blend Wrap Top',
      slug: 'linen-blend-wrap-top',
      shortDescription: 'Breezy linen wrap top with tie waist',
      categoryId: catMap['tops'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.3,
      reviewCount: 89,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Linen Wrap Top', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Linen Wrap Top back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'LWT-WHT-XS', price: 79.5, status: 'ACTIVE', attributes: { size: 'XS', color: 'White' }, imageUrls: [], inventory: { quantity: 50, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'LWT-WHT-S', price: 79.5, status: 'ACTIVE', attributes: { size: 'S', color: 'White' }, imageUrls: [], inventory: { quantity: 45, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'LWT-WHT-M', price: 79.5, status: 'ACTIVE', attributes: { size: 'M', color: 'White' }, imageUrls: [], inventory: { quantity: 38, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'LWT-WHT-L', price: 79.5, status: 'ACTIVE', attributes: { size: 'L', color: 'White' }, imageUrls: [], inventory: { quantity: 22, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Cashmere Turtleneck',
      slug: 'cashmere-turtleneck',
      shortDescription: 'Luxe cashmere turtleneck in relaxed fit',
      categoryId: catMap['tops'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      isSale: false,
      averageRating: 4.7,
      reviewCount: 203,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&q=80&w=600', altText: 'Cashmere Turtleneck', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Cashmere Turtleneck side', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'CT-CML-S', price: 189.99, status: 'ACTIVE', attributes: { size: 'S', color: 'Camel' }, imageUrls: [], inventory: { quantity: 30, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'CT-CML-M', price: 189.99, status: 'ACTIVE', attributes: { size: 'M', color: 'Camel' }, imageUrls: [], inventory: { quantity: 25, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'CT-CML-L', price: 189.99, status: 'ACTIVE', attributes: { size: 'L', color: 'Camel' }, imageUrls: [], inventory: { quantity: 18, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Ribbed Knit Bodysuit',
      slug: 'ribbed-knit-bodysuit',
      shortDescription: 'Stretchy ribbed bodysuit, perfect for layering',
      categoryId: catMap['tops'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: true,
      isNewArrival: false,
      isSale: true,
      averageRating: 4.4,
      reviewCount: 156,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Ribbed Bodysuit', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Ribbed Bodysuit back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'RKB-BLK-XS', price: 65, salePrice: 49, status: 'ACTIVE', attributes: { size: 'XS', color: 'Black' }, imageUrls: [], inventory: { quantity: 60, reservedQuantity: 0, lowStockThreshold: 10 } },
        { sku: 'RKB-BLK-S', price: 65, salePrice: 49, status: 'ACTIVE', attributes: { size: 'S', color: 'Black' }, imageUrls: [], inventory: { quantity: 55, reservedQuantity: 0, lowStockThreshold: 10 } },
        { sku: 'RKB-BLK-M', price: 65, salePrice: 49, status: 'ACTIVE', attributes: { size: 'M', color: 'Black' }, imageUrls: [], inventory: { quantity: 45, reservedQuantity: 3, lowStockThreshold: 10 } },
      ],
    },

    // --- OUTERWEAR ---
    {
      name: 'Oversized Wool Blazer',
      slug: 'oversized-wool-blazer',
      shortDescription: 'Structured oversized blazer in premium wool',
      categoryId: catMap['outerwear'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      isSale: true,
      averageRating: 4.6,
      reviewCount: 178,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Wool Blazer', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Wool Blazer back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'OWB-GRY-S', price: 299.99, salePrice: 249.99, status: 'ACTIVE', attributes: { size: 'S', color: 'Charcoal' }, imageUrls: [], inventory: { quantity: 15, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'OWB-GRY-M', price: 299.99, salePrice: 249.99, status: 'ACTIVE', attributes: { size: 'M', color: 'Charcoal' }, imageUrls: [], inventory: { quantity: 12, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'OWB-GRY-L', price: 299.99, salePrice: 249.99, status: 'ACTIVE', attributes: { size: 'L', color: 'Charcoal' }, imageUrls: [], inventory: { quantity: 10, reservedQuantity: 0, lowStockThreshold: 3 } },
      ],
    },
    {
      name: 'Classic Trench Coat',
      slug: 'classic-trench-coat',
      shortDescription: 'Timeless double-breasted trench coat',
      categoryId: catMap['outerwear'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.9,
      reviewCount: 91,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Trench Coat', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', altText: 'Trench Coat back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'CTC-BGE-S', price: 320, status: 'ACTIVE', attributes: { size: 'S', color: 'Beige' }, imageUrls: [], inventory: { quantity: 10, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'CTC-BGE-M', price: 320, status: 'ACTIVE', attributes: { size: 'M', color: 'Beige' }, imageUrls: [], inventory: { quantity: 8, reservedQuantity: 0, lowStockThreshold: 3 } },
      ],
    },

    // --- BOTTOMS ---
    {
      name: 'Wide Leg Trousers',
      slug: 'wide-leg-trousers',
      shortDescription: 'High-waisted wide leg trousers in premium crepe',
      categoryId: catMap['bottoms'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.5,
      reviewCount: 112,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&q=80&w=600', altText: 'Wide Leg Trousers', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Wide Leg Trousers side', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'WLT-NVY-XS', price: 129.5, status: 'ACTIVE', attributes: { size: 'XS', color: 'Navy' }, imageUrls: [], inventory: { quantity: 35, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'WLT-NVY-S', price: 129.5, status: 'ACTIVE', attributes: { size: 'S', color: 'Navy' }, imageUrls: [], inventory: { quantity: 40, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'WLT-NVY-M', price: 129.5, status: 'ACTIVE', attributes: { size: 'M', color: 'Navy' }, imageUrls: [], inventory: { quantity: 30, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'WLT-NVY-L', price: 129.5, status: 'ACTIVE', attributes: { size: 'L', color: 'Navy' }, imageUrls: [], inventory: { quantity: 20, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Pleated Midi Skirt',
      slug: 'pleated-midi-skirt',
      shortDescription: 'Flowing pleated skirt in midi length',
      categoryId: catMap['bottoms'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.6,
      reviewCount: 74,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Pleated Midi Skirt', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&q=80&w=600', altText: 'Pleated Midi Skirt back', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'PMS-BLK-S', price: 110, status: 'ACTIVE', attributes: { size: 'S', color: 'Black' }, imageUrls: [], inventory: { quantity: 25, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'PMS-BLK-M', price: 110, status: 'ACTIVE', attributes: { size: 'M', color: 'Black' }, imageUrls: [], inventory: { quantity: 22, reservedQuantity: 0, lowStockThreshold: 5 } },
        { sku: 'PMS-BLK-L', price: 110, status: 'ACTIVE', attributes: { size: 'L', color: 'Black' }, imageUrls: [], inventory: { quantity: 18, reservedQuantity: 0, lowStockThreshold: 5 } },
      ],
    },

    // --- ACCESSORIES ---
    {
      name: 'Structured Crossbody Bag',
      slug: 'structured-crossbody-bag',
      shortDescription: 'Compact structured bag in Italian leather',
      categoryId: catMap['accessories'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: true,
      isBestSeller: true,
      isNewArrival: false,
      isSale: true,
      averageRating: 4.8,
      reviewCount: 234,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=600', altText: 'Crossbody Bag', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=600', altText: 'Crossbody Bag open', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'SCB-TAN-OS', price: 119, salePrice: 89, status: 'ACTIVE', attributes: { color: 'Tan' }, imageUrls: [], inventory: { quantity: 40, reservedQuantity: 5, lowStockThreshold: 5 } },
        { sku: 'SCB-BLK-OS', price: 119, salePrice: 89, status: 'ACTIVE', attributes: { color: 'Black' }, imageUrls: [], inventory: { quantity: 35, reservedQuantity: 3, lowStockThreshold: 5 } },
      ],
    },
    {
      name: 'Chunky Loafers',
      slug: 'chunky-loafers',
      shortDescription: 'Platform chunky loafers in polished leather',
      categoryId: catMap['accessories'],
      brand: 'Lumière',
      status: 'ACTIVE',
      isFeatured: false,
      isBestSeller: false,
      isNewArrival: true,
      isSale: false,
      averageRating: 4.4,
      reviewCount: 56,
      images: [
        { imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=600', altText: 'Chunky Loafers', displayOrder: 0, isPrimary: true },
        { imageUrl: 'https://images.unsplash.com/photo-1591369822368-7c87c9ec7d57?auto=format&fit=crop&q=80&w=600', altText: 'Chunky Loafers side', displayOrder: 1, isPrimary: false },
      ],
      variants: [
        { sku: 'CL-BLK-36', price: 145, status: 'ACTIVE', attributes: { size: '36', color: 'Black' }, imageUrls: [], inventory: { quantity: 15, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'CL-BLK-37', price: 145, status: 'ACTIVE', attributes: { size: '37', color: 'Black' }, imageUrls: [], inventory: { quantity: 18, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'CL-BLK-38', price: 145, status: 'ACTIVE', attributes: { size: '38', color: 'Black' }, imageUrls: [], inventory: { quantity: 20, reservedQuantity: 0, lowStockThreshold: 3 } },
        { sku: 'CL-BLK-39', price: 145, status: 'ACTIVE', attributes: { size: '39', color: 'Black' }, imageUrls: [], inventory: { quantity: 14, reservedQuantity: 0, lowStockThreshold: 3 } },
      ],
    },
  ];

  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);

  console.log('\n✅ Database seeded successfully!');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
