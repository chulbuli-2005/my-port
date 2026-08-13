// function outer(){
//     let outerVar="i am in the outer scope"
//     function inner(){
//         console.log(outerVar)
//     }
//     return inner;
// }
// const closure=outer()
// closure()
// closure()

// step-1->
// - variale "outerVar" is created inside outer()
// - normally, the variable is disappier once the function is closed.
// step-2->
// - inner() defined inside outer() function.
// - is uses outerVar from their parent scope.
// step-3->
// - inside of calling inner(),we return the function itself.
// step-4->
// - outer() runs and return inner().
// - now closure holds the inner function.
// - but even though the outer() function is finished,but the outerVar is not destoryed.

// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         console.log(count);
//     }
// }
// const increment=counter();
// increment()
// increment()
// increment()

//countr is inside counter().
// returned function remember count.
// every time when we call increment() it updated the same count().
// closure -> inner function remember count even after counter() is finished/document.

// function outer(){
//     let name="Rakesh"
//     function inner(){
//         console.log(name)
//     }
//     return inner;
// }
// const fn=outer()
// fn()
// fn()

// function great(name){
//     return function(){
//         console.log("hello" +name)
//     }
// }
// const greatRakesh=great("Rakesh")
// greatRakesh()
//practice qs answers---
// function createCounter(){
//     let count=0;
//     return{
//         incrememt:function() {
//         count++;
//     },
//     getCount :function() {
//         return count;
//     }
//  } ;
// }
// const counter=createCounter();
// counter.increment();
// counter.increment();
// console.log(counter.getCount());


// function createMessage(msg){
//     return function(){
//         console.log(msg)
//     }
// }
// const sayHello=createMessage("Namaste Javascript")
// const sayHi=createMessage("i am here")
// sayHello();
// sayHi();

function add(a){
     function adding(b){
        return a+b;
    }
    return adding;
}
const sum =add(4)
console.log(sum(7))