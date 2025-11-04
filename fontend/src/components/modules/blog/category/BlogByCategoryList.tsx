import BlogItem from "@/components/modules/blog/BlogItem"


const BlogByCategoryList = ({ blogs }) => {
    return (
        <div>
            <div>
                <div className="grid grid-cols-4 gap-6 pt-8 max-w-screen-lg mx-auto">

                    {blogs[0].blogs.map(item => <BlogItem blog={item} />)}
                </div>
            </div>

        </div>
    )
}

export default BlogByCategoryList
