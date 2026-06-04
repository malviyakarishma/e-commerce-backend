const fs = require('fs');
const path = require('path');

const modules = [
  'products', 'categories', 'collections', 'cart', 'wishlist', 
  'compare', 'orders', 'reviews', 'inventory', 'analytics', 'users'
];

const destDir = 'C:/Users/Karishma/Downloads/e-commerce-backend/src/modules';

modules.forEach(mod => {
  const modDir = path.join(destDir, mod);
  if (!fs.existsSync(modDir)) {
    fs.mkdirSync(modDir, { recursive: true });
  }

  const singular = mod.endsWith('ies') ? mod.slice(0, -3) + 'y' : mod.endsWith('s') ? mod.slice(0, -1) : mod;
  const Capitalized = singular.charAt(0).toUpperCase() + singular.slice(1);

  // Controller
  const controllerCode = `import { Request, Response, NextFunction } from 'express';
import { ${Capitalized}Service } from './${singular}.service';

export class ${Capitalized}Controller {
  static async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ${Capitalized}Service.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await ${Capitalized}Service.getById(req.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}
`;
  fs.writeFileSync(path.join(modDir, `${singular}.controller.ts`), controllerCode);

  // Service
  const serviceCode = `export class ${Capitalized}Service {
  static async getAll() {
    return [];
  }

  static async getById(id: string) {
    return null;
  }
}
`;
  fs.writeFileSync(path.join(modDir, `${singular}.service.ts`), serviceCode);

  // Routes
  const routesCode = `import { Router } from 'express';
import { ${Capitalized}Controller } from './${singular}.controller';

const router = Router();

router.get('/', ${Capitalized}Controller.getAll);
router.get('/:id', ${Capitalized}Controller.getById);

export default router;
`;
  fs.writeFileSync(path.join(modDir, `${singular}.routes.ts`), routesCode);
});

console.log('Scaffolding complete!');
