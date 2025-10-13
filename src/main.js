// function one() {
//     console.log('this is me');
    
// }
// one();

// let one = function() {

//     console.log('this is one');
    
// }
// console.log(one);

// let one = () => {

//     console.log('this is one');
    
// }

// one();

// let three = () => 'this is three';



// console.log(three());



// function azim(i) {

//     console.log('this is azim' + i);
    
// }

// setTimeout(azim, 2000,+ " " + "miraz");

// setTimeout(() => {
//     console.log('this is form set time out');
    
// },2000);

// let item = 1;

// setInterval(() => {
//     console.log(item++);
    
// }, 1000)

let outPut = undefined;

let f1 = (callback) => {

    console.log('hello form f1');
     callback()

}     
let f2 = (callback) => {
    
    setTimeout(() => {
    
    outPut = [1,2,3]
    console.log(outPut);
      callback()
     
    }, 2000)
   
    
}
let f3 = () => {

    outPut.map((item) => {
        console.log(item);
        
    })
    
}

// f1(() => {
//     f2(() => {
//         f3()
        
//     })
    
// });
// f2();
// f3();
let text = 100;

let p1 = () => {
    return new Promise((resolve) => {
        console.log('this is promise one');
        resolve()
    })
}

let p2 = () => {

    return new Promise((resolve) => {
     
        setTimeout(()=> {
            console.log('this is promise two');
            resolve()
            
        }, 1000)
    })
}
let p3 = () => {
    return new Promise((resolve) => {
        console.log('this is promise three');
        resolve()
    })
}


// p1()
// .then(()=> 
//     p2()
// )
// .then(()=> 
//     p3()
// )

let ff1 =  () => {

    console.log('this is form ff1');
    
};

let ff2 = () => {

    return new Promise((resolve)=> {
        setTimeout(() => {
        console.log('this is form ff2');
        resolve()
        
    }, 2000)
     
    })
    
};

let ff3 =  () => {

    console.log('this is form ff3');
    
};



let outPut2 = async () => {

        try {
             ff1();
        await ff2();
         ff3();
        }
        catch(error)
         {
         console.log(error);
         
        }

    }

// outPut2();

let myBlogePost = fetch('https://jsonplaceholder.typicode.com/posts')

.then((inf) =>  inf.json())

.then((data) => console.log(data))


  
    











