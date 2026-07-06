// let str="java script"
// console.log(str)
// console.log(str.length) //11
// console.log(str[0]) //j
// console.log(str[3]) //a
// console.log(str[4]) //

//strings literals and interpolation
let obj={
    item:"pen",
    price: 10
}
//let object= 'the cost of the $ {obj.item} is $ {obj.price} rupees'
let object= 'the cost of the ${item} is ${price} rupees'
console.log(object)

//escape symbol
// let str="javascript"
// console.log(str)
// let str1="java\nscript"
// console.log(str1)
// let str2="java\tscript"
// console.log(str2)

//methods
// let str="webbocket"
// nit=str.toUpperCase()
// console.log(str)
// console.log(nit)
//note-> string cann't chnge their original character so thata why we will take one another variale to do this.
// let str1="WEBbocket"
// let nit=str1.toLowerCase()
// console.log(str1)
// console.log(nit)
//trim
// let str="   today is a good day       "
// console.log(str.trim())
// console.log(str.replaceAll(" ",""))
//concatination
// let str1="java"
// let str2="script"
// let str3="is a good language"
// let res = str1.concat(str2)
// console.log(res)
// let res1= str1 + str2 + str3
// console.log(res1)

//slice
// let str="web development"
// console.log(str.slice(2,4)) //b
// console.log(str.slice(4,7)) //web

//replace & repalce all
// let str="today is a good day and we read js in this day"
// console.log(str.replace("day","time"))
// console.log(str.replaceAll("day","time"))

//charAt
let str="web bocket API"
console.log(str.charAt(3))
console.log(str.charAt(6))
console.log(str.charAt(8))
