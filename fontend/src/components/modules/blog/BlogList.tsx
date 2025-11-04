import BlogItem from "@/components/modules/blog/BlogItem"

const BlogList = ({ blogs }) => {
    return (
        <div className="grid grid-cols-4 gap-6 pt-8 max-w-screen-lg mx-auto">

            {blogs.data.map(blog => <BlogItem key={blog._id} blog={blog} />)}



        </div>
    )
}

export default BlogList
