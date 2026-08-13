//find method->
// const students=[
//     {name: "rahul",marks:75},
//     {name: "amit",marks:85},
//     {name: "priya",marks:85},
//     {name: "sani",marks:80}
// ]
// const student=students.find((student)=> student.marks >= 85)
// console.log(student)

//reduce method
// const number=[10,20,30,40]
// const total=number.reduce((sum,num)=>{
//   return sum+num
// })
// console.log(total)

const products=[
    {name:"laptop",price:50000},
    {name:"mouse",price:1000},
    {name:"keyboard",price:2000}
]
const total=products.reduce((sum,product)=>{
    return sum+product.price
},0)
console.log(total)
