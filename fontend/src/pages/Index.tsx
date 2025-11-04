
import BlogList from "@/components/modules/blog/BlogList";
import { CategoryList } from "@/components/modules/blog/CategoryList";
import { useLoaderData } from "react-router";

function IndexPage() {

    const { categoryData, blogData } = useLoaderData();




    return (
        <div className="container mx-auto">

            <div className="max-w-[600px] text-center mx-auto pt-8">
                <h1 className="text-3xl font-bold md-4">Lorem ipsum dolor sit amet.</h1>
                <p className="text-[16px] ">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et temporibus ratione delectus deserunt dicta iure beatae quod blanditiis maxime facilis in, consectetur accusantium excepturi inventore esse explicabo doloremque. Magnam id voluptatibus accusantium porro doloribus ut earum quos adipisci?</p>
            </div>

            <div className="pt-6 pb-6">
                <CategoryList categories={categoryData} />
            </div>
            <BlogList blogs={blogData} />

        </div>
    );
}

export default IndexPage;