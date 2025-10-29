
import { useState } from "react";
import ProductList from "../../features/product/ProductList";
import Footer from "./Footer";
import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import type { Icart } from "../../interfaces/interface";

export type IsetCartsQuantity = (prop1: number, id: number) => void;



function MainLayout() {

    const [carts, setCarts] = useState<Icart[]>([]);

    const quantityHandler = (prop: number, id: number) => {

        const isCartExist = carts.find(cart => cart.id === id)

        if (!isCartExist) return
        if (prop <= 0) return

        const updateCarts = carts.map(cart => {

            if (cart.id === isCartExist.id) {
                return {
                    ...cart,
                    quantity: prop
                }
            } else {
                return cart
            }
        })

        setCarts(updateCarts)


    }

    const handleSetCarts = (cart: Icart) => {

        const newCart: Icart = {
            id: cart.id,
            name: cart.name,
            price: cart.price,
            quantity: 1,
            total() {
                return this.price * this.quantity
            }
        }
        const isCartExist = carts.find(c => c.id === cart.id);

        if (!isCartExist) {
            setCarts([
                ...carts,
                newCart
            ])

        }



    }





    return (
        <>
            <Header carts={carts} setCarts={quantityHandler} />
            <div className="">
                <div className="flex relative h-[calc(100vh-100px)]">
                    <LeftSidebar />
                    <ProductList setCarts={handleSetCarts}></ProductList>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default MainLayout;