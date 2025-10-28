import { IoSearchOutline } from "react-icons/io5";
import { FaFireFlameCurved } from "react-icons/fa6";
import { FiFolderPlus } from "react-icons/fi";
import { MdPhoneEnabled } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import React, { useState, type ReactElement } from 'react'
import Search from "../../features/search/Search";




const ListItem = ({ title, icon }: {
    title: string
    icon: ReactElement
}) => {



    return (
        <li>
            <button className="flex items-center dark:text-white py-2 px-3 border border-gray-300 w-full rounded-md cursor-pointer hover:bg-them group mb-2">
                {icon}
                <span className="ml-3 group-hover:text-white  dark:group-hover:text-black">{title}</span>
            </button>
        </li>
    )
}

const LeftSidebar = () => {

    const [isSearchShow, setIsSerchShow] = useState(false);

    const handleCllick = () => {

        setIsSerchShow(!isSearchShow)

    }

    const isSearceHandeler = () => {

        setIsSerchShow(!isSearchShow)

    }


    return (

        <div className="p-2 border-r border-r-gray-300 w-[220px] absolute left-0 top-0 h-full">
            <div onClick={handleCllick} className="border border-them rounded-md p-2 relative">
                <IoSearchOutline className="dark:text-white absolute top-1/2 left-[20px] -translate-1/2" />
                <span className="dark:text-white pl-[30px]">Quick search...</span>
            </div>
            <div className="mt-2">
                <ul>
                    <ListItem title="Trending" icon={<FaFireFlameCurved className="group-hover:text-white dark:group-hover:text-black" />} />
                    <ListItem title="New Releases" icon={<FiFolderPlus className="group-hover:text-white dark:group-hover:text-black" />} />
                    <ListItem title="Coming Soon" icon={<MdPhoneEnabled className="group-hover:text-white dark:group-hover:text-black" />} />
                    <ListItem title="Favorites" icon={<FaRegHeart className="group-hover:text-white dark:group-hover:text-black" />} />

                </ul>
            </div>

            {isSearchShow ? <Search isSerce={isSearceHandeler} /> : ""}

        </div>
    )
}

export default LeftSidebar
