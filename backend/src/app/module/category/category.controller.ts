import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import cacheAsync from "../../utils/cachAsync";
import { CategoryService } from "./category.service";

const getCategories = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const category = await CategoryService.getCategories();

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Category retrieved successfully",
        data: category
    })
})

const createCategory = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const category = await CategoryService.createCategory(req.body);
    res.json({
        status: "success",
        message: "Category created successfully",
        data: category
    })
})

const viewCategory = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const slug = req.params.slug;

    const category = await CategoryService.viewCategory(slug as string);

    res.json({
        status: "success",
        message: "Category retrieved successfully",
        data: category
    })
})

const updateCategory = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;

    const category = await CategoryService.updateCategory(id as string, req.body);

    res.json({
        status: "success",
        message: "Category updated successfully",
        data: category
    })
})

const deleteCategory = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {

    const id = req.params.id;

    const category = await CategoryService.deleteCategory(id as string);

    res.json({
        status: "success",
        message: "Category deleted successfully"
    })
})

const CategoryController = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory,
    viewCategory
}

export default CategoryController;
