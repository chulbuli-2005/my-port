//array
// let arr=[23,45,78,80,94,65,98,42]
// console.log(arr)
// console.log(arr.length)
// console.log(arr[0])
// console.log(arr[4])

//loop over an array
let heros=["iron men","bat man","spyder man", "super man"]
// for(let i=0; i<heros.length; i++){
//     console.log(heros[i])
// }
// for(let i of heros){
//     console.log(i)
// }
//array methods
// let fooditems=["burger","pizza","momos","pani-puri"]
// console.log(fooditems)
// fooditems.push("dahibara")
// console.log(fooditems)
// fooditems.pop()
// console.log(fooditems)
// fooditems.unshift("chowmin")
// console.log(fooditems)
// fooditems.shift()
// console.log(fooditems)

//tostring()
// let marks=[34,56,78,90,98]
// console.log(marks)
// let mark=marks.toString()
// console.log(mark)
// //concat
// let food=["burger","momos","pani-puri","chowmin"]
// let drink=["thumps-up","mocktail","cocktail"]
// let vegetable=["potato","onion","brinjal"]
// let res= food.concat(drink)
// console.log(res)
// let res1=[food + drink + vegetable]
// console.log(res1)
//slice
// let arr=[23,34,45,67,89,80,51,84]
// console.log(arr.slice(2,5))
// console.log(arr.slice(0,6))
// console.log(arr.slice(4,8))
// console.log(arr.slice(-3))
// console.log(arr.slice(4,-2))

//splice
//splice (add,remove,replace)
let months=["jan","march","april","june"]
console.log(months)
months.splice(1, 0, "feb")
console.log(months)
months.splice(4, 0, "may")
console.log(months)
months.splice(1,2)
console.log(months)

//practice question
let marks=[78,90,54,32,98,25,70]
let sum=0
for(let val of marks){
    sum=sum+val;
}
let avg=sum/marks.length
console.log(`avg marks of the student ${avg}`)

let items=[789,543,590,432,489]
let i=0;
for(let val of items){
    console.log(`value of index ${i}=${val}`);
    let offer=val/10;
    items[i]=items[i] - offer;
    console.log(`value after offer =${items[i]}`);
    i++;
}
