/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { Products as producstData, Products } from "./data";
import ProductCart from "./ProductCart";
export type HandelSetProductcart = (prop1: number) => void;


const ProductList = ({ setCarts }: { setCarts: any }) => {
    const manupulatedProducts = producstData.map((product) => {
        return {
            ...product,
            isFavorite: false,
        }
    })
    const [products, setProducts] = useState(manupulatedProducts);

    const handelSetProductcart: HandelSetProductcart = (prop1: number) => {

        const isProductExist = Products.find(Product => Product.id === prop1)

        if (!isProductExist) return

        const updateProduct = Products.map((Product) => {

            if (Product.id === isProductExist.id) {

                return {
                    ...Product,
                    // isFavorite: Product.isFavorite ? false : true
                    isFavorite: !Product.isFavorite
                }
            } else {
                return Product
            }
        })

        setProducts(updateProduct)

    }



    return (
        <div className="w-[calc(100%-220px)] ml-auto grid grid-cols-5 gap-2 overflow-y-scroll p-2">


            {Products.map(Product => <ProductCart setProducts={handelSetProductcart} key={Product.id} Product={Product} setCarts={setCarts} />)}


        </div>
    );
}

export default ProductList;