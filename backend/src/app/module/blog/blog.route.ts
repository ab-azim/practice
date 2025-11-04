import { Router } from "express";
import { BlogController } from "./blog.controller";

const router = Router();

router.get('/all', BlogController.allBlog);
router.get('/get/:slug', BlogController.viewBlog);
router.get('/category/:categorySlug', BlogController.categoryWithBlogs);
router.post('/create', BlogController.createBlog);
router.post('/update/:id', BlogController.updateBlog);
router.post('/delete/:id', BlogController.deleteBlog);

export const BlogRouters = router;