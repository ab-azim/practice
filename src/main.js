// let arr = ['apple', 'banana', 'mango', 'papa'];

// // let a = arr[0];

// // let b = arr[1];

// // let [gg, l, ... c] = arr;
// // console.log(gg, l, c);

// let pArr = [2, 3, 4, 5];

// let [, , a] = pArr;

// // console.log(a);


// let arr1 = [1, 2, 3 , 4, 5];

// let arr2 = [10, 11, 12, 13];


// let arr3 = arr1.push(...arr2);

// // console.log(arr1);

// function test(a, b,...p) {

//     console.log(a, b, p);


// }

// // test(1, 2, 3, 4, 5)


// let myObj = {

//     name: 'azim',

//     gmail: 'tamim@gmail.com',

//     add: 'dhaka',

//     age: 20

// }


// let {name, gmail} = myObj;

// console.log(name, gmail);

// let a = 100;

// let b = a;

// b = 200;

// console.log(a, b);


// let c = {

//     name: 'azim',

//     age: 20
// };



// let d = c;
// d.name = 'arafat' 

// console.log(c, d);


// function abc(a,b) {

//     return a + b;

// }

// console.log(10, 20);



// function ab (a) {

//     return function  (b) {

//         return a + b
//     }
// }

// let test = ab(10)

// console.log(test(20));



// content.style.display = 'none'


// let ff = document.getElementById('toggler');
// ff.addEventListener('click', () => {

//         if(content.style.display == 'none') {

//             content.style.display = 'block'
//         }

//         else {
//            content.style.display = 'none' 
//         }


//     // console.log(content.style.display);

// })

// ff.addEventListener('click', () => {

//     let classLi = content.classList.contains('hidden')

//     if(classLi == true) {
//  content.classList.remove('hidden')

//     }
//     else {
//          content.classList.add('hidden')
//     }




// })


// function counter() {

//     let count = 0;

//     let countDiv = document.getElementById('count-div');
//     let incrementBtn = document.getElementById('increment');
//     let decrementBtn = document.getElementById('decrement');



//     let increment = () => {
//         countDiv.innerHTML = ++count
//     }

//     let decrement = () => {
//         if (count == 0) {
//             return

//         }
//         countDiv.innerHTML = --count

//     }

//     incrementBtn.addEventListener('click', increment);

//     decrementBtn.addEventListener('click', decrement);

//     let content = document.getElementById('content');
// }

// function counter2() {

//     let count = 0;

//     let countDiv = document.getElementById('count-div2');
//     let incrementBtn = document.getElementById('increment2');
//     let decrementBtn = document.getElementById('decrement2');



//     let increment = () => {
//         countDiv.innerHTML = ++count
//     }

//     let decrement = () => {
//         if (count == 0) {
//             return

//         }
//         countDiv.innerHTML = --count

//     }

//     incrementBtn.addEventListener('click', increment);

//     decrementBtn.addEventListener('click', decrement);

//     let content = document.getElementById('content');
// }

// function counter3 () {

//     let count = 0;

//     let countDiv = document.getElementById('count-div3');
//     let incrementBtn = document.getElementById('increment3');
//     let decrementBtn = document.getElementById('decrement3');



//     let increment = () => {
//         countDiv.innerHTML = ++count
//     }

//     let decrement = () => {
//         if (count == 0) {
//             return
//         }
//         countDiv.innerHTML = --count

//     }

//     incrementBtn.addEventListener('click', increment);

//     decrementBtn.addEventListener('click', decrement);

//     let content = document.getElementById('content');
// }



// counter()

// counter2()

// counter3()


let root = document.getElementById('root');

let newArr = [];

for (let i = 0; i < 10000; i++) {

    newArr.push(`<span class="block">item no: ${i}<span/>`)

    // root.innerHTML += `<span class="block">item no: ${i}<span/>`

};

root.innerHTML = newArr.join("");

console.log(newArr);




