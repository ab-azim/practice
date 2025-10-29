import type { Icart } from "../../interfaces/interface";
import CartItem from "./CartItem";

function CartList({ carts }: { carts: Icart[] }) {
    return (
        <>
            {carts.map(cart => <CartItem key={cart.id} cart={cart} />)}


        </>

    );
}

export default CartList;