import { model, Schema } from "mongoose";
import { IBlog } from "./blog.interface";

const blogSchema = new Schema<IBlog>(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true },
        categoryId: { type: Schema.Types.ObjectId, ref: "category", required: true },
        details: { type: String, required: true },
    },
    {
        versionKey: false,
        timestamps: true,
    }
);


const Blog = model('blog', blogSchema);

export default Blog;