
// import PoroductCart from "../../features/product/PoroductCart"
// import ProductList from "../../features/product/ProductList"
import PoroductCart from "../../features/product/PoroductCart"
import Footer from "./Footer"
import Header from "./Header"
import LeftSidebar from "./LeftSidebar"


const MainLaout = () => {
    return (
        <>
            <Header />

            <div className="h-[calc(100vh-115px)]">
                <div className="flex relative h-[calc(100vh-115px)]">
                    <LeftSidebar />
                    <div className="w-[calc(100%-220px)] ml-auto grid grid-cols-5 gap-2 p-2 overflow-y-scroll">
                        <PoroductCart />
                        <PoroductCart />
                        <PoroductCart />
                        <PoroductCart />
                        <PoroductCart />
                        <PoroductCart />

                    </div>

                </div>

            </div>

            <Footer />
        </>
    )
}

export default MainLaout
