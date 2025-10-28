
import { IoSearchSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";

const SearchItems = () => {

    return (
        <div className='flex gap-4 items-center bg-them/35 px-4 py-2 mb-3'>
            <div className='w-[50px]'>
                <img src="./product/i1.jpg" alt="image" />
            </div>
            <div>
                <h4 className='text-[16px]'>No item found</h4>
                <span className='text-[12px] block'>Lorem ipsum book name here</span>
                <strong className='text-[12px]'>BDT: 200 TK</strong>
            </div>
        </div>

    )
}

const Search = ({ isSerce }) => {
    return (
        <div className='w-full fixed top-0 left-0 backdrop-blur-md z-10 h-screen flex justify-center items-start'>
            <div className='w-[500px] py-5 bg-white rounded-md mt-[60px]'>
                <div className='relative border-b border-b-gray-300 pb-2 px-5'>
                    <IoSearchSharp className='absolute top-1.5 ' />
                    <input type="text" placeholder='Type your favorite book name here ...' className='w-full pl-6 focus:outline-0' />
                    <IoMdClose onClick={() => isSerce()} className='absolute -top-3 right-3 text-lg cursor-pointer' />
                </div>
                <div className='h-[100px] flex justify-center items-center'>
                    <p>No item found</p>
                </div>
                <div className='overflow-y-scroll h-[250px]'>
                    <SearchItems />
                    <SearchItems />
                    <SearchItems />
                    <SearchItems />
                    <SearchItems />
                </div>
            </div>
        </div>
    )
}

export default Search
