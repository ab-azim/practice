/* eslint-disable @typescript-eslint/no-explicit-any */

import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import ProductDetailsPopup from "./ProductDetailsPopup";
import { useState } from "react";
import type { IProduct } from "./data";
import type { HandelSetProductcart } from "./ProductList";
import { FaHeart } from "react-icons/fa6";

const ProductCart = ({ Product, setCarts, setProducts }: { Product: IProduct; setCarts: any, setProducts: HandelSetProductcart }) => {


    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border border-gray-300 p-1">
            <img onClick={() => setIsOpen(!isOpen)} className="w-full" src={Product.image} alt="alt" />
            <h4 onClick={() => setIsOpen(!isOpen)} className="text-[14px] dark:text-white cursor-pointer hover:text-theme">{Product.name}</h4>
            <span className="text-[12px]  hover:text-theme">{Product.category}</span>
            <div className="flex gap-x-1 my-3">

                {Array(Product.rating).fill(null).map((_, i) => <FaStar key={i} className="text-[10px] text-theme" />)}

            </div>
            <div className="flex">
                <button onClick={() => setCarts(Product)} className="bg-theme cursor-pointer h-[35px] mr-4 w-[calc(100%-58px)] rounded-sm text-sm">{Product.price}| Add to cart</button>
                <button onClick={() => setProducts(Product.id)} className="w-[35px] cursor-pointer h-[35px] border border-theme rounded-md flex justify-center items-center">
                    {Product.isFavorite
                        ? <FaHeart className="text-theme" />
                        : <FaRegHeart className="dark:text-white" />
                    }


                </button>
            </div>

            {isOpen && <ProductDetailsPopup Products={setCarts} Product={Product} onclose={() => setIsOpen(false)} />}

        </div>
    )
}

export default ProductCart;