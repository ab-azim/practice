import { model, Schema } from "mongoose";
import { ICategory } from "./category.interface";

const categorySchema = new Schema<ICategory>({
    name: { type: String, required: true },
    slug: { type: String, required: true }
}, {
    versionKey: false,
    timestamps: true,
});


const Category = model("category", categorySchema);

export default Category;



