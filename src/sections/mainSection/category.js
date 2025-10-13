import foodCategory from "../../components/foodCategory";
import { foodCategoryListItems } from "../../../data/data";
// import { modalbar } from "../../components/modal";


let categoryHeader =  `<h2 class="text-4 font-[500] py-3">Explore Categories </h2>`;

let foodElements = foodCategoryListItems.map(function(item){
    return foodCategory(item);
})

let categoryParentElements=`
         <div class="grid grid-cols-5 gap-x-4">
         ${foodElements.join("")}
         </div>`;

        //  add modal

// let modalsection = document.getElementById("modalsection");

// // let foodcartsection = document.querySelectorAll(" foodcatitem");
// // modalsection.innerHTML = modalbar();

// let food = document.getElementById("food");

// food.addEventListener("click",function(event){

//     let classnamechak = event.target.classList.contains('foodcatitem');
//     if(classnamechak == true) {
//         // console.log(classnamechak );
//         modalsection.innerHTML = modalbar();
//     }
    
    
// })

// console.log(food); 

// remove modal

// modalsection.addEventListener("click", function(event){

//      let classnamechak = event.target.classList.contains('hamidul');

//      if(classnamechak == true) {
//          modalsection.innerHTML ="";
//      }

//     // console.log(classnamechak );
// })




let categoryFullElements = categoryHeader + categoryParentElements;

export default categoryFullElements; 