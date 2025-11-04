const baseUrl = "http://localhost:3000";

export const getIndexPageData = async () => {

    const categoryResponse = await fetch(`${baseUrl}/api/category/all`)
    const categoryData = await categoryResponse.json();


    const blogResponse = await fetch('http://localhost:3000/api/blog/all')
    const blogData = await blogResponse.json();


    return {
        blogData,
        categoryData
    }

}

export const blogByCategoryLoader = async ({ params }) => {

    const response = await fetch(`${baseUrl}/api/blog/category/${params.slug}`)

    const data = await response.json();

    return data

}