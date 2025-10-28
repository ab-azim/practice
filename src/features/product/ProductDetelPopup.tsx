import { IoIosHeart } from "react-icons/io";

const ProductDetelPopup = () => {
    return (

        <div className='w-full fixed top-0 left-0 backdrop-blur-md z-10 h-screen flex justify-center items-start'>
            <div className='w-[670px]  bg-white rounded-md mt-[60px] overflow-hidden'>
                <div className="flex">
                    <div className="p-5">
                        <h2 className="text-[22px] font-[700]">Prenlter Prestion Pssquik</h2>
                        <span className="text-[14px]">Comedy/Drama</span>
                        <p className="text-[14px] my-[10px]">When I Feel Alone is a deeply introspective story that explores themes of isolation, connection, and healing. Through the protagonist's journey, readers are reminded of the importance of reaching out and finding support.</p>
                        <div className="flex items-center gap-4">
                            <button className="bg-them p-1.5 text-[12px] px-4 rounded-md">$140 | Add to cart</button>
                            <IoIosHeart className=" border border-them p-1.5 text-[30px]  rounded-md text-them" />
                            <button className="bg-them py-1.5 text-[12px] px-4 rounded-md">Close</button>
                        </div>
                    </div>
                    <div className="">
                        <img src="./product/i2.jpg" alt="pick" className="h-full w-[400px]" />
                    </div>
                </div>
            </div>
        </div>


    )
}

export default ProductDetelPopup
