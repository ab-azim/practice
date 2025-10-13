import { MdLightMode } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
// import { themMoodHandeler } from "../../utils/themMoodHandelar";
import { useEffect, useState } from "react";
import { themMoodHandeler } from "../../utils/themMoodHandelar";

const Header = () => {

    const [theme, setTheme] = useState("dark-theme");

    // console.log('hello');

    // let test = "";


    const clickHandler = () => {
        // themMoodHandeler("dark-mode")
        // test = 'anther'
        setTheme((prev) => {

            if (prev == "dark-theme") {
                return "light-theme"
            } else {
                return "dark-theme"
            }
        })
    }

    useEffect(() => {
        themMoodHandeler(theme);
    }, [theme])


    return (
        <header className="py-4 border-b border-b-gray-300 px-2">
            <div className="container mx-auto flex justify-between items-center">
                <span className="font-bold text-2xl text-[#00D991] dark:text-white">
                    DivineBook {theme}
                </span>
                <div className="flex gap-2">
                    <button onClick={clickHandler} className="border border-[#00D991] p-2 cursor-pointer rounded-md bg-[#00d99129] text-[#00D991] dark:text-white"><MdLightMode /></button>
                    <button className="border border-[#00D991] p-2 cursor-pointer rounded-md bg-[#00d99129] text-[#00D991] dark:text-white"><MdOutlineShoppingCart /></button>
                </div>
            </div>
        </header>
    )
}

export default Header
