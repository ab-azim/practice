import React from 'react'

interface ProductListInterface {

    children: React.ReactNode;
}

const ProductList = ({ children }: ProductListInterface) => {
    return (
        <div className='grid grid-cols-3 gap-3 bg-amber-200 w-[calc(100%-220px)] ml-[220px]'>

            {children}

        </div>
    )
}


export default ProductList  
