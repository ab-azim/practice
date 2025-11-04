
import BlogByCategoryList from "@/components/modules/blog/category/BlogByCategoryList";
import { useLoaderData } from "react-router"


const BlogByCategory = () => {

    const { data } = useLoaderData();

    console.log(data);



    return (
        <>
            <div className="max-w-[600px] text-center mx-auto pt-8">
                <h1 className="text-3xl font-bold md-4">{data[0].name}</h1>

            </div>

            <BlogByCategoryList blogs={data} />
        </>
    )
}

export default BlogByCategory
