/* eslint-disable @typescript-eslint/no-explicit-any */

import { Products } from "./data";
import ProductCart from "./ProductCart";

const ProductList = ({ setCarts }: { setCarts: any }) => {
    return (
        <div className="w-[calc(100%-220px)] ml-auto grid grid-cols-5 gap-2 overflow-y-scroll p-2">


            {Products.map(Product => <ProductCart key={Product.id} Product={Product} setCarts={setCarts} />)}


        </div>
    );
}

export default ProductList;