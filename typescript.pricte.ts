/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prefer-const */




let a: string = 'my name';

let b: number = 24;

let c: number[] = [22, 23, 24,];

let d: string[] = ['azim', 'minul'];


type Tstring = string;


let e: Tstring = "this is string"

// enum Role {
//     ADMIN = "ADMIN",
//     USER = "USRE"

// }

type Tuser = {

    name: string;
    email: string;
    password: number;
    role: "ADMIN" | "USER"

}


let obj1: Tuser = {

    name: "abdul azim",

    email: "aa@gmail.com",

    password: 1234,

    role: "ADMIN"
}

let student1: Tuser = {
    name: "abdul",
    email: "aa@gmail.com",
    password: 789,
    role: "USER"
}

let zz: string = "miraz"

// zz as number = 12


// type Istudente = string[];

// type Istudente = Array<string>;

type Istudente<pram> = Array<pram>;

let hh: Istudente<string> = ['gg', 'fgg']

let ll: Istudente<number> = [1, 2, 3, 4];


type Icar<T> = Array<T>;

type Icarobj = {

    name: "string";
    color: "string";

}

// let mycar1:Icar<Icarobj> = [{

//     name: "klj",

//     color: "fde"
// }]

// let uus: any = 123;


// (uss as number).


type Obj2<T> = {

    name: string;

    email: string;

    option: T
}


let obj2: Obj2<number[]> = {

    name: 'my name',

    email: 'miraz@gmail.com',

    option: [1, 2, 3, 4]
}

// type F1 = (property: string) => void


let f1 = (property: string): void => {

    // return 'ghj'
}

let fnValu = f1('fgr')


