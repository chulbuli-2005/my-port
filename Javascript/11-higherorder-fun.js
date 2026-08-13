//function takes another function as argument--->>>>>>>>>>
// function great(name){
//     return "hello" + name;
// }
//     function processUserInput(callback){
//         const name="ravi"
//         console.log(callback(name))
    
// }
// processUserInput(great)
//note-> processUserInput takes great as a parameter.
// it call great(name)->so processUserInput is a higher order function.

//function returning another function(closure+HOF)
function multiplier(factor){
    return function(num){
        return num*factor
    }
}
const double=multiplier(2)
console.log(double(5))
//note-> multiplier return a function,return function remember "factor"
//this is both a closure+HOF
//here multiplier is a HOF bcz it returns another function insixde it.

//real world ex-(build-in-function)->
const number=[1,2,3,4]
const square=number.map(function(num){
    return num*num;
})
console.log(square) //[1,4,9,16]
//here map() is the higher order function.