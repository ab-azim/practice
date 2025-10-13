import foodCategory from "./components/foodCategory";

import { headerSectionElements } from "./sections/header/header";
import leftSidebarElements from "./sections/leftSidebar/leftSidebar";
import bannerSectionElements from "./sections/mainSection/banner";
import foodbd from "./sections/mainSection/cart";
// import foodElimnts from "./sections/mainSection/cart";
import categoryFullElements from "./sections/mainSection/category";


let leftSidebar = document.getElementById('leftSidebar');
leftSidebar.innerHTML = leftSidebarElements;

let headerSection = document.getElementById('headerSection');
headerSection.innerHTML = headerSectionElements;

let bannerSection = document.getElementById('bannerSection');
bannerSection.innerHTML = bannerSectionElements;

let foodCategorySection = document.getElementById('foodCategorySection');
foodCategorySection.innerHTML = categoryFullElements;

let food = document.getElementById("food");
food.innerHTML = foodbd;


