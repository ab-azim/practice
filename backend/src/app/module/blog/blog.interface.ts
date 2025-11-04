import { Types } from "mongoose";

export interface IBlog extends Document {
    title: string;
    slug: string;
    categoryId: Types.ObjectId;
    details: string;
    createdAt?: Date;
    updatedAt?: Date;
}