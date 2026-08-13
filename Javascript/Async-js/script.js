// asynchronous program :-

// console.log("one")
// console.log("two")
// setTimeout(() => {
//     console.log("Hello")
// }, 5000 ) // 5000 ms = 5s
// console.log("three")
// console.log("four")

// // callback function example :-

// function sum(a,b){  // normal function
//     console.log(a + b)
// }
// // a & b are the parameter
// // here sum is a normal function

// function calc(a, b, sumCallback) {  // main / callback function
//     sumCallback(a, b)
// }
// // sumCallback -> a function passed as an argument. inside calc it
// // call the calback function.

// calc(1, 3, sum) // function passed as an argument - {sum}
//-------------------------------------------------------
// function great(name){
//     console.log("hello"+name)
// }

// // greate() is a normal function
// // takes name & print the gritings
// function user(name,callback){// main/callback function
//     callback(name)
// }
// user("rakesh",great)//callback -> greate()

//---------------------------------------------
// function getData(dataId,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataId)
//         if(getNextData){
//             getNextData()
//         }
//     },4000); //400 ms =4s
// }

// //callback hell problem ->
// console.log("getting data-1..........")
// getData(1,()=>{
//     console.log("getting data-2........")
//    getData(2,()=>{
//     console.log("getting data-3........") 
//     getData(3,()=>{
//     console.log("getting data-4........")
//     getData(4,()=>{
//     console.log("getting data-5........")
//     getData(5)
//     })
// })
//    })
// })

// Promise example------------------------------------------------------------------------------>
// let promise = new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         console.log("i am a promise")
//         resolve("success")
//         //reject("some network issue occured")
//     },8000)
// })

//solution of callback hell by using promise-->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// function getData (dataId){

//     return new Promise ((resolve,reject) =>{
//         setTimeout(()=>{
//             console.log("data",dataId)
//             resolve ("succes")
//             //reject("error")
//         },5000)
//     })
// }
// getData(1)
// .then(()=>{
//      return getData(2)
//     .then(()=>{
//         return getData(3)
//         .then(()=>{
//         return getData(4)
//         .then(()=>{
//         return getData(5)
//         })
//     })
//     })
// })

//example of .then & .catch...............................................
//  const getPromise = () => {
//     return new Promise ((resolve,reject) => {
//         console.log("i am promise")
//         resolve("success")
//         //reject("error")
//     })
//  }
//  let Promise = getPromise();
//  Promise.then((res)=>{
//     console.log("promise fulfilled",res)
//  })
//  promise.catch((err)=>{
//     console.log("promise rejected",err)
//  })

//async & await------------------------------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// function API(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("wheather APP")
//             resolve("success")
//             //reject("error")
//         },4000)
//     })
// }
// async function getData(){
//     await API
// }
//solution of callback hell using async & await->>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
 function getData (dataId){

   return new Promise ((resolve,reject) =>{
       setTimeout(()=>{
           console.log("data",dataId)
          resolve ("succes")
             //reject("error")
      },5000)
         })
 }
 async function getAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
    await getData(4);
 }