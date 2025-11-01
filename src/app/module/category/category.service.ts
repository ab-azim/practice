import { makeSlug } from "../../utils/makeSlug";
import { ICategory } from "./category.interface";
import Category from "./category.model";

const getCategories = async () => {
    const categories = await Category.find({});

    return categories;
}

const createCategory = async (payload: ICategory) => {
    const payloadCategory = {
        ...payload,
        slug: makeSlug(payload.name)
    }
    const category = await Category.insertOne(payloadCategory);

    return category;
}

const viewCategory = async (slug: string) => {
    const category = await Category.findOne({ slug });

    if (!category) {
        throw new Error("category does not exist");
    }

    return category;
}

const updateCategory = async (id: string, payload: ICategory) => {

    const category = await Category.findById(id);

    if (!category) {
        throw new Error("category does not exist");
    }

    const updatedPayload = {
        ...payload,
        slug: makeSlug(payload.name),
    }

    const updatedCategory = await Category.findByIdAndUpdate(id, updatedPayload, { new: true })

    return updatedCategory;

}

const deleteCategory = async (id: string) => {

    const category = await Category.findOne({ _id: id });
    console.log(category);


    if (!category) {
        throw new Error("category does not exist");
    }

    const deletedCategory = await Category.findByIdAndDelete(id)

    return deletedCategory;

}


export const CategoryService = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory,
    viewCategory
}

