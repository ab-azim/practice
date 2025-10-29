/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaRegHeart } from "react-icons/fa";
import type { IProduct } from "./data";

function ProductDetailsPopup({ onclose, Product, Products }: { onclose: () => void; Product: IProduct; Products: any }) {
    return (
        <div className="w-full  h-screen fixed top-0 left-0 bg-white/30 backdrop-blur-md z-10 flex justify-center items-start">
            <div className="w-[620px] overflow-hidden bg-white rounded-md mt-[60px] border border-theme flex">
                <div className="w-[calc(100%-160px)] p-4">
                    <h2 className="text-2xl font-bold">{Product.name}</h2>
                    <span className="text-[12px]">{Product.category}</span>
                    <p className="text-sm mt-2  text-gray-600 mb-3">{Product.description}</p>
                    <div className="flex">
                        <button onClick={() => Products(Product)} className="bg-theme cursor-pointer h-[35px] mr-4 w-[160px] rounded-sm text-sm">{Product.price} | Add to cart</button>
                        <button className="w-[35px] cursor-pointer h-[35px] border border-theme rounded-md flex justify-center items-center">
                            <FaRegHeart className="dark:text-white" />
                        </button>
                        <button onClick={() => onclose()} className="h-[35px] px-5 bg-theme rounded-md ml-4 cursor-pointer">
                            Close
                        </button>
                    </div>
                </div>
                <div className="w-[160px] ">
                    <img className="w-full" src={Product.image} alt="a" />
                </div>
            </div>
        </div>
    );
}

export default ProductDetailsPopup;