import { foodCartItems } from "../../../data/data";
import { fooditems } from "../../components/food";
import { modalbar } from "../../components/modal";

 
let bar = foodCartItems.map(function(list){
    return fooditems(list)
})

let foodHeader = `<h2 class="text-4 font-[500] py-3 mt-4">Foods & Drinks</h2>`;

let foodsection = `  <div class="grid grid-cols-4 gap-4 mb-[100px]">


                ${bar.join("")}



                </div>`;

// modalstart

let food = document.getElementById("food");




let modalstart = document.getElementById("modalsection")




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
   
})
// modal eand

modalstart.addEventListener("click",function(e) { 

    let arafat = e.target.classList.contains("hamidul") 
     
    if(arafat == true) {

             modalstart.innerHTML = "";
    }


})


    

    




let foodbd = foodHeader + foodsection;

export default foodbd;

// console.log(foodbd);
