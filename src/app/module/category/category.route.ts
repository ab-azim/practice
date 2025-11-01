import { Router } from "express";
import CategoryController from "./category.controller";

const router = Router();

router.post('/create', CategoryController.createCategory);
router.get('/all', CategoryController.getCategories);
router.post('/update/:id', CategoryController.updateCategory);
router.post('/delete/:id', CategoryController.deleteCategory);
router.get('/slug/:slug', CategoryController.viewCategory);

export const CategoryRoutes = router;