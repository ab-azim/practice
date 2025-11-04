import { makeSlug } from "../../utils/makeSlug";
import Category from "../category/category.model";
import { IBlog } from "./blog.interface";
import Blog from "./blog.model";

const allBlog = async () => {
    const allBlogs = await Blog.aggregate([
        {
            $lookup: {
                from: "categories",
                localField: "categoryId",
                foreignField: "_id",
                as: "categoryDetails"
            }
        }
    ]);
    return allBlogs;
}

const createBlog = async (payload: IBlog) => {
    const blogPayload = {
        ...payload,
        slug: makeSlug(payload.title)
    }
    const blog = await Blog.insertOne(blogPayload);

    return blog;
}

const viewBlog = async (slug: string) => {

    const isBlogExist = Blog.findOne({ slug: slug });

    if (!isBlogExist) {
        throw new Error("blog does not exist");
    }

    const blog = await Blog.aggregate([
        {
            $match: { slug: slug }
        },
        {
            $lookup: {
                from: "categories",
                localField: "categoryId",
                foreignField: "_id",
                as: "category"
            }
        }

    ]);

    return blog;
}

const updateBlog = async (id: string, payload: IBlog) => {

    const updatePayload = {
        ...payload,
        slug: makeSlug(payload.title),
    }

    const blog = await Blog.findByIdAndUpdate(id, updatePayload, { new: true });

    if (!blog) {
        throw new Error("Blog not found")
    }

    return blog;

}

const deleteBlog = async (id: string) => {
    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
        throw new Error("Blog not found")
    }

    return blog;
}

const categoryWithBlogs = async (categorySlug: string) => {

    const isCategoryExist = await Category.findOne({ slug: categorySlug });

    if (!isCategoryExist) {
        throw new Error("Category does not exist");
    }

    const categoryWithBlogsData = await Category.aggregate([
        {
            $match: { slug: categorySlug }
        },
        {
            $lookup: {
                from: "blogs",
                localField: "_id",
                foreignField: "categoryId",
                as: "blogs"
            }
        }
    ]);

    return categoryWithBlogsData;
}

export const BlogService = {
    allBlog,
    createBlog,
    viewBlog,
    updateBlog,
    deleteBlog,
    categoryWithBlogs
}