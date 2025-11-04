import { NextFunction, Request, Response } from "express";
import cacheAsync from "../../utils/cachAsync";
import { BlogService } from "./blog.service";

import httpStatus from "http-status-codes";


const allBlog = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const allBlogs = await BlogService.allBlog();
    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Blogs retrieved successfully",
        data: allBlogs
    })
})

const createBlog = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const blog = await BlogService.createBlog(req.body);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Blog created successfully",
        data: blog
    })
})

const viewBlog = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const slug = req.params.slug;
    const blog = await BlogService.viewBlog(slug as string);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Blogs retrieved successfully",
        data: blog
    })

})

const updateBlog = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const blog = await BlogService.updateBlog(id as string, req.body);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Blog updated successfully",
        data: blog
    })
})

const deleteBlog = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const id = req.params.id;
    const blog = await BlogService.deleteBlog(id as string);

    res.status(httpStatus.CREATED).json({
        status: "success",
        message: "Blog deleted successfully",
        data: blog
    })
})

const categoryWithBlogs = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {
    const categorySlug = req.params.categorySlug;
    const categoryWithBlogsData = await BlogService.categoryWithBlogs(categorySlug as string);

    res.status(httpStatus.OK).json({
        status: "success",
        message: "Category with blogs retrieved successfully",
        data: categoryWithBlogsData
    })
})

export const BlogController = {
    allBlog,
    createBlog,
    viewBlog,
    updateBlog,
    deleteBlog,
    categoryWithBlogs
}