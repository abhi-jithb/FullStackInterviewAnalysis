// ------------Js logic and flow-----------------

// if([] == true){         //[] is a truthful value || [] = 0 and true = 1 so condition is failed and directs to else block 
//     console.log("absent")
// }
// else{
//     console.log("present")
// }

// ---------------object manipulation----------------------

// let obj = {
//     a:{
//         b: undefined
//     }
// }
// console.log(obj.a?.b?.c?.d??"abhijith"); //output:abhjith || chaining operator || null opertator '??' || left handd value , right hand value || nullified etc being said tooo || if left hand is nullified also abhjith is printed

// -----------------scope and variables--------------------------

// var abc = 25;

// if(function f(){}){  
//     abc = abc+typeof f  //scope  of f is seperated and if we go outside the scope it will be destroyed
// }
// console.log(abc)    //25undefined

// --------------------asynchrnous coding-----------------------

// function add1(a){
//     return function add2(b){
//         if(b === undefined){
//             return add1(a);
//         }else{
//             return add1(a+b);
//         }
//     }
// }
// console.log(add1(1)(2)(3)(4)(5)(6)(7)(8)(9)(10)());

// above if  wrong but to note ijust copied to work on

// -------------------------------------------------------------------------
// dataypes -> primitive, non primitive functionities, examples, and differences.
// -------------------------------------------------------------------------
// template literals - back tick etc


// -------------------------------REACT.js-------------------------------------

// difference btwn class components and functional components
// package.json Vs package-lock.json
// dev dependency Vs normal dependency
// expressjs -> to use js in the backend we need ro create a environment called nodejs. it is framework that is based on nodejs.
// define a route in express code

app.use("/", (req, res) => {
    res.status(200).json({message: "server running"})
})

// use of jwt -> session base and jwt  base,  basicall creating token...

// diff mongodb Vs nosql
// figure tag Vs image tag
// display none Vs visibility hidden
// CSS border Vs CSS outine

