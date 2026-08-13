//ex->1
// const arr1=[1,2,3]
// const arr2=[...arr1,4,5,6]
// console.log(arr2)
// -> ...arr1 spreads element-> 1,2,3 then 4,5,6 are added.

//ex-2
// const original=[10,2,3]
// const copy=[...original]
// console.log(copy)
// console.log(original)

//ex-3()
// const user={
//     name:"ravi",
//     age:25
// }
// const updateUser={
//     ...user,
//     city:"bhubaneswar"
// }
// console.log(updateUser)

//ex-4(override values)->>>>>>>>>>>>>
// const user={
//     name:"ravi",
//     age:25,
//     city: "Dhenkanal"
// }
// const updateUser={
//     ...user,
//     age :30,
//     city:"Delhi"
// }
// console.log(updateUser)

//ex-5(spread in an function argument)->>>>>>>>>>>>>>>>>
function add(a,b,c){
    return a+b+c;
}
const nums=[1,2,3]
console.log(add(...nums)) //6

//rest operator
// function add(...numbers){
//     console.log(numbers)
// }
// add(10,20,30,40)
//10,20,30,40 ->...numbers->10,20,30,40
// rest operator collects all the values into an array called numbers

function student(name,...marks){
    console.log(name)
    console.log(marks)
}
student("malaya",80,90,100)
//spread-> expand(expand the array)
//rest->collect (collect the values to make array)