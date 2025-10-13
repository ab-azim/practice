import { foodCartItems } from "../../../data/data";
import { cartsection } from "../../components/cartsection";
import { emptyElimants } from "../../components/emptycart";
import { fooditems } from "../../components/food";
import { modalbar } from "../../components/modal";

 
let bar = foodCartItems.map(function(list){
    return fooditems(list)
})

let foodHeader = `<h2 class="text-4 font-[500] py-3 mt-4">Foods & Drinks</h2>`;

let foodsection = `  <div class="grid grid-cols-4 gap-4 mb-[100px]">


                ${bar.join("")}

                </div>`;


let food = document.getElementById("food");
let modalstart = document.getElementById("modalsection");
let cartAriya = document.getElementById("cart-ariya");
cartAriya.innerHTML = emptyElimants

 let cartItems = [];


// modalstart
food.addEventListener("click", function(event) {

   let target = event.target.getAttribute('data-item_id'); 

    let output = foodCartItems.find(function(item){
  
        return item.id == target;

    })

    // console.log(output);
    
    let popupchick = event.target.classList.contains("foodcatitem")
    
    if(popupchick == true) {

        modalstart.innerHTML = modalbar(output);

    } 

    // Add to cart
    
    let addBtn = event.target.classList.contains("add-btn")

   

    if(addBtn == true) {
        // console.log('yes');
    let itemId = event.target.getAttribute('data-id')

    // console.log(itemId);

    let getDataFormDatabas =  foodCartItems.find(function(item) {

        return item.id == itemId;

    })

    let exit = cartItems.find(function(item){

        return item.id == getDataFormDatabas.id;

    })

    if(exit == undefined) {
    
          cartItems = [...cartItems,{
        ...getDataFormDatabas,
        quantity: 1,
    }];

     showcartitems(cartItems);

    }

    // cartItems.push(getDataFormDatabas);

  
    // console.log(cartItems);

    }

   
})
// modal end

modalstart.addEventListener("click",function(e) { 

    let arafat = e.target.classList.contains("hamidul") 
     
    if(arafat == true) {

             modalstart.innerHTML = "";
    }


})


// amni

function showcartitems(cartItems) {

    let totalCartItemPrice = cartItems.reduce(function(total, item){

        return total + item.price;

    }, 0);

    // console.log(totalCartItemPrice);
    
    
 
    // console.log(cartItems);
    let cartItemObj = {
        items: cartItems,
        totalPrice: totalCartItemPrice
    }

    if(cartItems.length == 0) {

        cartAriya.innerHTML = emptyElimants;
    }

    else {

        cartAriya.innerHTML = cartsection(cartItemObj);

    }
    

}

let foodbd = foodHeader + foodsection;

export default foodbd;


