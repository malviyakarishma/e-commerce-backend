const fs = require('fs');
const path = require('path');

const srcModelsDir = 'C:/Users/Karishma/Downloads/e-commerce/src/models';
const destModulesDir = 'C:/Users/Karishma/Downloads/e-commerce-backend/src/modules';

const models = [
  { file: 'User.ts', module: 'users', dest: 'user.model.ts' },
  { file: 'Analytics.ts', module: 'analytics', dest: 'analytics.model.ts' },
  { file: 'CMS.ts', module: 'cms', dest: 'cms.model.ts' },
  { file: 'Cart.ts', module: 'cart', dest: 'cart.model.ts' },
  { file: 'Category.ts', module: 'categories', dest: 'category.model.ts' },
  { file: 'Collection.ts', module: 'collections', dest: 'collection.model.ts' },
  { file: 'Order.ts', module: 'orders', dest: 'order.model.ts' },
  { file: 'Product.ts', module: 'products', dest: 'product.model.ts' },
  { file: 'Review.ts', module: 'reviews', dest: 'review.model.ts' },
  { file: 'Settings.ts', module: 'settings', dest: 'settings.model.ts' },
  { file: 'Wishlist.ts', module: 'wishlist', dest: 'wishlist.model.ts' }
];

models.forEach(model => {
  const srcPath = path.join(srcModelsDir, model.file);
  const destDirPath = path.join(destModulesDir, model.module);
  const destPath = path.join(destDirPath, model.dest);

  if (fs.existsSync(srcPath)) {
    if (!fs.existsSync(destDirPath)) {
      fs.mkdirSync(destDirPath, { recursive: true });
    }

    let content = fs.readFileSync(srcPath, 'utf8');
    
    // Clean up mongoose.models.* || 
    content = content.replace(/mongoose\.models\.\w+\s*\|\|\s*/g, '');

    fs.writeFileSync(destPath, content);
    console.log(`Migrated ${model.file} to ${model.module}/${model.dest}`);
  } else {
    console.warn(`Model ${model.file} not found in src!`);
  }
});
