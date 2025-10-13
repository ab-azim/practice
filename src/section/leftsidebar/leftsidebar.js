import { mainMenuListItems } from "../header/data/data";
console.log(mainMenuListItems);


let siteLogo = `

 <div class="h-[50px] flex items-center">
    <a href="#"><img src="public/images/logo.png" alt="logo" /></a>
</div>


`;

function buildList() {
    let output = mainMenuListItems.map(function(item) {

        // console.log(item);
        return ` <li>
                    <a href="#" class="menu-li">
                     ${item.svg}
                    <span>${item.title}</span>
                     </a>
                </li>`       
    })

    return output.join(" ");
    
}

console.log(buildList());


// function buildlis() {
   
//     let output = mainMenuListItems.map(function(text) {

//         console.log(text);
        

//     })

//     buildlis();
    
// }

let mainMenu = `
  <nav class="mt-[15px]">
                <ul>
                    ${buildList()}
                  
                </ul>
            </nav>

`;

let leftsidebarEliments = siteLogo + mainMenu;

export default leftsidebarEliments;