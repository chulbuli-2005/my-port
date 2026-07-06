//number
let age = 35
console.log(age)
console.log(typeof(age))

//bigint
var a = BigInt("678")
console.log(a)
console.log(typeof(a))

//string
let b = "web bocket"
console.log(b)
console.log(typeof(b))

//null
const d= null
console.log(d)
console.log(typeof(d))

//undefined
let mySalary;
console.log(mySalary)
console.log(typeof(mySalary))

//boolean
let isSalaryCredited = false
console.log(isSalaryCredited)
console.log(typeof(isSalaryCredited))

//symbol
let y=Symbol("hello")
console.log(y)
console.log(y.description)
console.log(typeof(y))
//symbols are unique
//it is used to create hidden or private properties.
//it is useful in large application.
const sym1=Symbol("id")
const sym2=sym1
console.log(sym1===sym2)