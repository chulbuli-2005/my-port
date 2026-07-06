// function countVowels(str1){
//     let count=0;
//     for(const char of str){
//         if(
//             char === "a"||
//             char === "e"||
//             char === "i"||
//             char === "o"||
//             char === "u"|| 
//         ){
//             count++;
//         }
//     }
//     console.log(count)

// }
// countVowels("apple")

//type a function
// function myFunction(){
//     console.log("today is a good day")
//     console.log("we learn js function")
// }
// myFunction()

//type b function (parameterized function)->
// function myFunction(a,b) { //parameter
//     console.log(a+b)
// }
// myFunction(3000,5000) //value of parameter
// myFunction(400,500)
// myFunction(6,8)

//for each loop->
//let arr=[1,2,3,4,5,6,7,8,9]
// arr.forEach(function printval(val){
//     console.log(val)
// })
// 
// let arr1 =["goa","delhi","mumbai"]
// arr1.forEach((val)=> {
//     console.log(val)
// })

//example of map function
// let nums=[4,5,6,8,9,3,2]
// let newArr =nums.map((val) => {
//     return val*val
// })
// console.log(nums)
// console.log(newArr)

//filter method
// let arr=[2,3,4,5,6,7,8,9]
// let evenArr =arr.filter((val) => {
//     return val %2 === 0;
// })
// console.log(arr)
// console.log(evenArr)

// we are given array of marks of student, filter out of the maks of student that scored more than 90
let marks =[89,86,34,91,32,64,92,45]
let newMarks = marks.filter((val) => {
    return val =val >90;
})
console.log(newMarks)