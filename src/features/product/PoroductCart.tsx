
import { IoIosHeart } from "react-icons/io";
import { IoMdStar } from "react-icons/io";



const PoroductCart = () => {
    return (
        <div>
            <div className="border border-gray-300 p-1.5">
                <img className="w-full" src="./product/i1.jpg" alt="image" />
                <h4 className="text-[12px] text-[700] mt-[15px] dark:text-white">Once Upon a Time... in Hollywood</h4>
                <span className="text-[12px] dark:text-white">Comedy/Drama</span>
                <div className="flex mt-[8px]  mb-[10px] text-them gap-1">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                </div>
                <div className="flex items-center justify-between">
                    <button className="bg-them py-1.5 text-[12px] px-4 rounded-md">$140 | Add to cart</button>
                    <div className="mr-1.5 border border-them p-1.5 rounded-md text-them">
                        <IoIosHeart />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default PoroductCart
