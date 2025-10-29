import type { IsetCartsQuantity } from "../../componens/layout/MainLayout";
import type { Icart } from "../../interfaces/interface";
import CartItem from "./CartItem";

function CartList({ carts, setCarts }: { carts: Icart[], setCarts: IsetCartsQuantity }) {
    return (
        <>
            {carts.map(cart => <CartItem key={cart.id} cart={cart} setCarts={setCarts} />)}


        </>

    );
}

export default CartList;