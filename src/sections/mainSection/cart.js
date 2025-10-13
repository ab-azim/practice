import { foodCartItems } from "../../../data/data";
import { fooditems } from "../../components/food";

let bar = foodCartItems.map(function(list){
    return fooditems(list)
})

let foodHeader = `<h2 class="text-4 font-[500] py-3 mt-4">Foods & Drinks</h2>`;

let foodsection = `  <div class="grid grid-cols-4 gap-4 mb-[100px]">


                ${bar.join("")}



                </div>`;


let foodbd = foodHeader + foodsection;

export default foodbd;

// console.log(foodbd);
