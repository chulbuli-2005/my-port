Syllabus of your training :- 
---------------------------
frontend part -> 
1. HTML (Structuring the website)
2. CSS (styling the web pages)
    - Bootstrap (light weight framework)
    - Tailwind (light weight framework)
3. Javascript (Building logic / function)
    - React JS (library of JS)
    - Next JS (Framework of React JS)

Backend part -> 
4. Node JS 
    - Express JS (framework)
Database part -> 
5. MongoDB 
    - Mongoose (framework)
API Integration & Security -> 
6. restFul API integration 
7. Authentication & Authorization 

Artificial Inteligence -> 
8. Basic LLM's model (large language model)
9. Promt Engineering 
10. ChatGPT/ OpenAI/ Gemini etc.. 
11. AI chatbot 

Deployment & Devops Part -> 
12. Hosting in vercel, render like cloud platform 
13. use Docker / AWS for deployment & pipeline 

Capstone project -> 
14. build end-to-end MERN stack project 
15. AI integration with MERN 

HTML :- 
- HTML stands for Hyper text markup language. 
- it is used for structuring the websites. 
- HTML is a markup language because HTML contain the skeleton structure of a web page also it builts on tags so that why we tell them HTML is a markup language. 
- all the HTML written through some tag lines. 
- the main element/ tag of HTML is <html>. 
Head :- 
- in head tag we have some tag like <title> & some meta elements. 
- <title> tag contain our website title in the title bar. 
- meta elements help us to create responsive with screen size. 
- we also attched some external style sheet link in that head tag. 
Body :- 
- body contain all the page structure of a web page. 
- we can design & development all the things in that body part. 
Heading :- 
- heading is a mojor element in our HTML page. 
- there are 6 types of header are there (h1 - h6)
- <h1> is the bigger heading & <h6> is the smaller heading. 
Paragraph :- 
- paragraph play a major role to describe our data or information briefly. 
- it is denoted by a element <p>.
Break :- 
- it is used to break the line & creating a new line. 
- it is denoted by <br>
- it is single tag. 
Horizontal :- 
- it is used for creating a horizontal line. 
- it is denoted by <hr>
- it is also a single tag. 
Image Tag :- 
- when we put a image in our website we just need a <img> tag for put our image. 
- <img> also is a single tag. 
- in that <img> tag we have some elements to configure our image in a right direction so we need some attributes. 
- attributes means it's an behaviour of an HTML element. 
- in <img> tag we have some attributes like, 
    -> src (image source)
    -> alt (alternate of the image, we can put image name)
    -> height (image height)
    -> width (image width)
Anchor Tag :- 
- it is used to attched some outside links in our web pages. 
- anchor tag contain 2 attributes -> href & target
- HREF -> hyper reference -> reference a point or page to another page. 
- target -> it means how we can open that link 
    -> _self -> it open that link in our own website itself
    -> _blank -> it will open that link by creating a new tab
- anchor tag denoted by <a>

HTML Formatting :- 
- to format our text in a proper way. 
- there are 10 types of formatting are present.. 
1. <b> -> bold the text
2. <i> -> italic the text
3. <em> -> emphasized the text
4. <small> -> smaller the text
5. <ins> -> inserted the text
6. <del> -> deleted the text
7. <mark> -> marked the text
8. <strong> -> stronger the text
9. <sup> -> superscript the text
10. <sub> -> subscript the text

HTML Table :- 
- As we draw a normal table to maintain our data so html also provide a table like structure. 
- <table> is the main tag of html table. 
- inside html table we have 
    - <tr> -> table row 
    - <td> -> table data 
    - <th> -> table heading 

ex. 

sl. no.     name    salary 
1          rakesh   23000
2          ridhi    54000 
3          sai      67000
4          ritesh   43000 

HTML LIST :- 

- As our day to day life, when we store some data inside a proper format that we called our list of data. 
- HTML also provide a list to store some data inside it. 
- in HTML there are 2 types list are there.... 

1. Unordered list -> 

- when we store that data in a un-organized form that called our unordered list. 
- it is denoted by <ul>.
- inside <ul> tag we have <li> tag. (<li> -> list item)

2. Ordered list -> 

- when we store that data in a organized form that called ordered list. 
- it is denoted by <ol>.
- inside <ol> tag we have <li> tag. (<li> -> list item)

ex. 

- my fav. skills are -> (UL)
    - HTML 
    - CSS 
    - JS 

- my fav. hobbies are -> (OL)
    1. read newspaper 
    2. do coding 
    3. practicing 

Block Level element & inline element in HTML :- 

Block Level element -> 
- a block level element always starts on a new line, and the browser automatically add some space before & after the element. 
- a block level element always takes up the full width available. 
ex. <div>, <p>, <main>, <form> , <section> etc.... 

Inline Element -> 
- An inline element does not starts on a new line. 
- An inline element only takes up as much width as necessary. 
ex. <span>, <label>, <button> <sup>, <sub> , <br> etc..... 

Form in HTML :- 
- An HTML form is used to collect some user input for the data storage purpose. 
- <form> tag is the main tag of HTML Form. 
- inside <form> tag we have lavel & input tag for take the user input. 
- there are some input tags like -> 

1. <input type="text">
2. <input type="button">
3. <input type="checkbox">
4. <input type="color">
5. <input type="date">
6. <input type="email">
7. <input type="file">
8. <input type="hidden">
9. <input type="image">
10. <input type="month">
11. <input type="number">
12. <input type="password">
13. <input tyoe="radio">
14. <input type="range">
15. <input type="search">
16. <input type="submit">
17. <input type="time">
18. <input type="url">
19. <input type="week">
20. <input type="tel">

CSS :- 

- CSS stands for cascadding style sheet. 
- Basically CSS works for the designing & styling our web pages. 
- CSS is not a programming language, it's a styling language.. 
- syntax :- 

selector{
    properties: value;
}

ex. 

h1{
    color: red;
}

- in the above example h1 is the selector, color is the properties & red is the value of that properties. 
- there are 3 types of css are present. like.. 

1. inline CSS :- 

- we used inline css inside the tag name. 
- inline css have highest priority by compare with other types of css. 
- we can put our styling by creating a "style" attribute inside the tag. 

2. Internal CSS :- 

- we used internal css inside <head> tag, by creating a <style> tag inside it. 
- internal css used many cases for small codebase. 

3. External CSS 

- we used external css by creating a separate CSS file and link that file in our HTML page. 
- we can link the external css file by <link> tag.
- it is most popularly used because everyone wants to see the clean code so all files have to be separated. 

Selector in CSS :- 

- we used css selectors for selecting an HTML element for the shake of designing. 
- there are basically 5 types of selectors are there... 

1. ID selector :- 

- is selector is a type of selector that used for unique design. 
- it is denoted by "#".

2. Class selector 

- class selector is a type of selector that used for similar design in multiple element. 
- it is denoted by "."
3. Group selector

 -Group selector is a type of selector that used for design more than one element by creating a group.
4. Universal selector

-Universal selector is a type of selector that used to design whole HTML element in a single design.
-It is denoted by"*".
5. Element selector

-Element selector is a type of selector that used for design single single element separately.
1.create a simple div with a id"box".add some text content inside the div.set background color blue.
2.create 3 heading with h1,h2,h3.give them all a class heading & set color of heading to red.

Properties in css:
1. color:red/blue/green etc...
2. background color:red/green/blue etc...
3. text-align:left/right/center
4. text-decoration:underline/overline/line-through
5. font-weight:normal/bold/bolder/100/300/900 etc....
6. font-family:italic/san-sarif/roboto/cursivee etc.....
7. line-height:1/2/4/5 etc....
8. text-transform:uppercase/lowercase/capitalize
etc.....

Box model in css:- 
- box model is used for properly placed the  element in the right direction.
- it major all the size of that particular element and place them.
- there are 5 types of box model
1. heigh
2. width
3. margin(left,right,top,buttom)
4. border(border-radius)
5. padding(left,right,top,buttom)

Display properties in css:-
- we used display property to showcase our element in a proper form to display.
- basically there are 4 types of display properties
1. display-inline-> tasks only the space required by the element
2. display-block-> taska full space available in width
3. display-inline-block->similar to display inline but difference is that when we apply padding over here.
4. display-none->to remove element from the document flow.(none-nothing)

Flex-box in css:-
- we can use css flexbox to create one dimensional design in a single page.
- flex-box have some properties like...
1. display:flex;
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content:center/space-between/space-evenly/space-around
4. align-item: center/top/buttom
5. flex-wrap: wrap/no-wrap

Grid-layout in css:-
- css grid layout is a two dimensional layout system for the web.
- A grid is a collection of horinzontal and vertial lines creating a pattern against which we can line up our design element.
- some imp. properties of grid-layout...
1. display:grid;
2. grid-template-column: repeat(4,1fr)/100,200,300;
3. grid-gap: 20px,30px, etc...
4. grid-auto-rows: 100px,200px etc...\

css units:-
- basically there are multiple units in css but we will discuss some im. units.
1. px(pixel)-fixed
2. %(percentage)-percentage fully depends upon their parent element
ex. rakesh-100 ->20%-> 20
    bikash-1000 ->20%->200
3. vh(viewport height) & vw(viewport width)--> it will increase or decrease their size as per the screen size.
4. vmax(viewport maximum)-->if the screen size can e sqized to a phone screen so our content can be small so it break that and create a new line of content.
5. em & rem(root units of css)--> we can handle all the tag by a root element/tag so that it would be feasible for our content.

html-semantic tags
css-animation (scale,skew,rotate,etc....),keyframe,position property.

position property in CSS:-
- the position property specify the type of positioning method used for an element.
- there are 5 types of position property are there:-
1. static - default value,it's not change their position.
2. relative- the element is positioned relative to it's normal position.
3. absolute- the element is positioned relative to it's ancestors.
4. fixed - the element is positioned relative to the browser window.
5. sticky- the element is positioned based on the user scroll position.

Animation in CSS:-
 Animation (transition): to change the state of an object
- transition enables you to define the transition between ywo states of an elementt.
- some important transition poperties are:-
1. transition-property: property you want to transition (font-size,color,bg color)
2. transition-duration:  2s/3s/4s etc.....
3. transition-timing-function: ease-in/ease-out/ease-in-out/linear/steps(4)etc....
4. transition-delay: 2s/3s/4s etc....
- transition shorthand (property names/duration/timing-function/delay)
  eg..transition: font-size 2s ease-in 5s; 

Animation(transform):-
- it is used to apply 2D & 3D transformation to an element.
1. transform(rotate)->
   - transform: rotate(45deg/90deg etc...)
   - rotate:45deg;
   - rotatex:45deg;
   - rotateY:45deg;
   - rotateZ:45deg;
2. Transform(scale)->
   - transform scale(2/3 etc..)
   - transform: scale(1,2)
   - transform: scaleX(0.5)
   - transformY:scaleY(0.5)
   - transformZ:scaleZ(0.5)
3. Transform(skew)->
   - transform: skew(45deg);
   - transform: skewX(45deg); 
   - transform: skewY(45deg);
   - transform: skewZ(45deg);

rest topic:-
HTML-semantic tags
CSS- key-frames animation

Javascript:-
- javascript is used for building logics of a web page.
- javascript is a high level programming language,used in both client side(frontend) as well as server side(backend).
- javascript comes from echma script so we see the latest version of javascript in terms of echma script.
- the latest version of javascript is ES16.
- Node js is the run-time environment of javascript. 

variables in javascript:-
- variable is a container to store some digital data inside it.
- in javascript there are 3 types of variable are there..
1. var:-
  - var is a type of variable which is used for changing the variable value in later stage.
  - var is used in older browser so now in these days we wil dont use the most of the cases. 
2. let:- 
  - let is a type of variable which is also used for changing the variable value in later stage.
  - let is a block scope/function scope so we have been used let most of the cases.
3. const:- constant

rules for creating the variable name:-
- variable names are case sensitive "a" & "A" is different.
- only letter,digits,underscore & special character is allowed.(do not keep white space over here)
- only letter,underscore or special character(only $ and underscore_) should be the first character only.
- reserveed words can't be a variable name.
eg. for,while,var,let,console 

datatype in javascript:-
- datatype is an attribute associated with a piece of data that tells a computer system how to interpret its value.
- in datatype we use "typeof" operator to know what type of data it is.
- mainly in javascript there are 2 types of datatype are there..
1. primitive datatype
- in primitive datatype there are 7 types of primiive datatypes are there.
1. Number- Number are the type of datatype those it contain some numerical value.
2. Boolean- in boolean datatype we got boolean value like true/false.
3. Undefined- the data is not define
4. Null- nothing
5. bigInt- big integer value
6. String- sequence of characters
7. Symbol- in symbol we got one symbol of more than one value.
2. non-primitive/reference datatype
  - reference datatype are the type of datatype which can hold multiple element in a single frame
  - there are 3 types of reference datatypes are there.
1. Array
2. Object
3. Function

1. Array:- 
      - array is a collection of simil;ar type of data stored in contaigious memory location.
      - array index starts from "0".

      ex. let arr = [34, 78, 90, 65,]
    2. object:-
    - 0bject is a reference datatype where we can store more than one element in a single frame.
    - mainly object are working on (key:value)pair.
    
    3. Function:-
    - function is a block of code that perform specific task.
    - functionnreduce our code complexity, time & space complexity.
    - Syntax :-
    function creation ->
    
    function my_schedule(){
      console.log("i wake up at 5 am")
      console.log("then take a good shower")
      console.log("eat breakfast with a cup of tea")
    }

    function calling ->

    my_schedule()
    my_schedule()




----------------------------------------------------------------------------Date-01/july/26
Operator in JS :-
--------------------.

 - operator are key feature to do some task or operate some task.
 - ex. A+B
 - in the above example A & B are the operands & "+" sign is our operator.

 in javascript, there are 5 types of operator are there....
   1. Arithmetic operator -> (+,-,*,/,%,**)
   2. assignment operator -> (=, +=, -=, *=, /=, %=, **=)
   3. compairsion operator -> ( ==, !==, ===, <, >, <=, >=)
   4. logical operator -> Logical and (&&), Logical OR (||), Logical NOT (!)
   5. Unary operator -> Increament (++), decrement (--)

Conditional statement ->
-------------------------.
 
 - to implement some condition in the code.
 - there are 3 types of conditional statement are there...
  
  1. if-condition:-
  - if condition is true then statement is true.
  - syntax :-
  if(condition){
    statement
  }

  2. if-else-condition :-
   - if condition is true then statement is true otherwise false.
   - syntax :-
   if(condition){
    statement
   }else{
    statement
   }
  3. if-elif condition :-
   - it's check the condition multiple times , where the condition is true, it returns the statement.
   - syntax :-
   if(condition){
    statement
   }else if(condition){
    statement
   }

   Practice task :-
    write a code which give grades to student according to their score...
    1. 90-100(A)
    2. 80-89(B)
    3. 70-79(C)
    4. 60-69(D)
    5. 50-59(E)
    6. 0-49(F- Fail)

 Loops in javascript :-
------------------------.
    - loops are used to execute a piece of code again & again.
    - there are 5 types of loops are there...
  1. For loop
  2. While loop
  3. do-while loop
  4. for-in loop
  5. for-of loop

  1. for loop ->
    - Syntax :-
    for(initialization; condition; updation){
      statement
    }

  ex. we want to print "javascript" 5 times...

  for(let i=1; i<=5; i++){
    console.log(javascript)
  }
Working ->
   i=1 -> javascript
   i=2 -> javascript
   i=3 -> javascript
   i=4 -> javascript
   i=5 -> javascript
   
  2. While loop:->
   - Syntax :-

   initislization;
   while(condition){
    statement;
    updation;
   }

  3. do-while loop:->
  - Syntax :-

  initialization;
  do(
    statment;
    updation;
  ) while(condition)

  4. for-in loop :->
     - it iterates on string & array

  5. for-of loop :-> 
    - it iterates on object.




  -------------------------------------------------------------------------------------------Date-02/july/26

  String in javascript:-
  -----------------------.
  - basicaly string is a sequence of character used to represent text.
  - create a string -> let str = "Web bocket".
  - we calculate the string length -> str.length property.
  - we calcualte the string index -> str[0], str[1], str[2] etc....

String literals :-
------------------.
- it's a way to have embedded expression in string.
- it's denoted by symbol ``.

string interpolation:-
- to create string by doing substitution of placeholder.
- ex: > string text ${expression} string text.

escape symbol in string:-
1. \n -> new line
2. \t -> new tab

string methods:-
1. str.toUpperCase()
2. str.toLowerCase()
3. str.trim()
4. str.slice(start,(end-1))
5. str1.conact(str2)
6. str.replace(oldVal,newVal)
7. str.replaceAll(oldVal,newVal)
8. str.charAt(idx)

Array in javascript:-
- Array is a collection of items.
- ex. let arr=["iron man", "bat man", "spyder man"]
- array index starts from "0".
- indexing of array-> arr[0],arr[1] etc....

looping over an array:-
- loop->iteration
- syntax->
for( let i=0; i< arr.length(); i++) {
    statement
}

methods of array:-
1. push() -> adda an element to end of an array
2. pop()-> remove from the end of the -array
3. toString()-> convert rray to string
4. concat()-> add to or more array/ join multiple array
5. unshift()-> add an element to the start of an array
6. shift()-> remove an element to the start of an array
7. slice()-> return a piece of the array
8. splice()-> change original array(add,remove,replace)

practice qs:-
1. for a given array with marks of students-> [78,90,54,32,98,25,70].find the average marks of the student.
2. for a given array with price of 5 items->[789,543,590,432,489].all items have an offer of 10% off of them. change the array to store final price after applying offer.

function in javascript:-
- it is a block of code that perform specific task,can be invoked or called whenever we eed.
- ex. (in-build function)
1. console.log("hello")-> in this code .log() is a function
2. "abc" .toUpperCase() -> in this code .toUpperCase() is a function
3. [1,2,3].push(4)-> in this code .push() is a function
- there are 2 types of function in javascript
1. normal function
-> Type A function->
//function creation->
 function function_Name(parameter_1,parameter_2){
    //do some task
 }
 // function calling->
  function_name(arg_1,arg_2)

2. Arrow function->
- it is a compact way of writing a function.
- it uses map() function to retrive the backend data,filter() function for filterise our data etc...
// funtion creation->
const function_Name= (param_1,param_2)->{
//to do some task
} 
//function calling->
function_name(arg_1,arg_2)
normal function->
function sum(a,b){
    return a+b;
}
sum(2,3)
arrow function->
const sum=(a,b) => {
    return a+b;
}
sum(2,3)
questions:-
1. create a function using the "function" keyword that takes a string as an argument & return the number of vowels in that string(TCS)

map method/function in js:-
- create a new array with result of some operation. the value it's callback return are used to form a new array. Normally we create a new array by calling the function in every array element.
- map doesn't change the original array.
- it does not execute the function for empty array. 
- syntax:-
arr.map(callbackFunction(value,index.array))

filter method /function:-
- create a new array of element that gives true for a condition/filterization.
- ex. all even array in the given digits.
let newArr= arr.filter((val) =>{
    return val % 2 ===0;
})

for each loop in array:-
- arr.forEach(callbackFunction)
- callbackFunction -> it is a function to execute for each element in the array.
- callbackFunction is a function that passed as an argument of another function.

Advance js:-
1. DOM
2. Event & Event handling
3. sync & async code(promise, .then, .catch, async & await)
4. API handling

DOM in javascript:-
- DOM stands for document object model.
- when a web page is loaded, the browser create a document object model of thet page.
- the HTML dom model is constructed as a tree like structure.
windows-> document-> HTML-> Head-> meta tags & title
                         ->body-> h1,h2,img etc.....
why we used DOM in javascript :-
- javascript can change all the HTML element in the page.
- javascript can create, delete or edit any HTML page directly through DOM.
- javascript can also access CSS styling directly.

window object:-
- the window object represents an open window in a browser.
- it is a browser object and it automatically created by browser.
- it is also a global object with  lots of properties & methods.

DOM manipulation :-
1. selecting with ID -> document.getElementById("myID")
2. selecting with class -> document.getElementByClassName("myClass")
3. selecting with tag-> document.getElementByTagName("p") 
4. Query selector ->
   - document.querySelector("id/class/tag")
   - document.querySelectorAll("id/class/tag")
5. Attributes-> 
   - getAttribute(attr)-> to get the attribute value
   - setAttribute(attr, value)-> to set the attribute value
6. Insert element->
   - node.append(ele) -> adds at the end of the node(inside)
   - node.prepend(ele)-> add at the start of the node (inside)
   - node.after(ele)-> adds aafter the node
   - node.before(ele)-> adds before the node
7. Delete element->
   - node,remove(ele)->remove the node

  
Event in javascript :-
- The change in the state of an object is known as event.
- some famous event are....
  1. Mouse events(click, dblclick)
  2. keyboard event (keypress, keyUp, keyDown)
  3. form event (submit)
  4. print event...


Event Handling :-
- syntax :-

node.event = () =>{
  // handel here 
}

Event object :-
- it is a special object that has details about the event.
- all event handler hava access to the event objects properties & methods.
- syntax:-

node.event = (e) =>{
  //handel here 
}

- in methods you can get -> e.target, e.type etc.....

practise task:-
Q: create a toggle button that changes the screen to dark mode when clicked & light mode when clicked again.


 Synchronous :-
- it means the code runs in a particular sequence of instruction give in the program.
- Each instruction waits for the privious instruction to complete it's execution.
ex.
console.log("one")
console.log("two")
console.log("three")

output -> one two three

Asynchronous :-
- Due to synchronous programming , sometimes imp. instruction get blocked due to some privious instruction, which causes a dealy in the UI.
- asychronous code execution allows to execute next instuction immediatelly and doen't block the flow.

 ex.
        console.log("one")
        console.log("two")
        setTimeout(() =>{
            console.log("three")
        }, 4000)//4000 ms = 4 s

        console.log("four")
        console.log("five")

output -> one, two ,four ,five, three

callback in javascript :-

- a callback function which passed as an argument of another function.


callback hel :-

-it's nested callback stacked below one after another forming a pyramid structure.
- this style of programming becomes difficult to understand & manage.

promise in JS :-

- it is a solution of callback hell.
- syntax :-

let promise = new promise ((resolve,reject)=>{
    //statement
})


- a javascript promise object can be ->>


1. pending -> the result is undefined
2. resolved -> the result is a value (fulfilled)
3. reject -> the result is an error

- promise.then((res)=>{
    //statement
})
- promise.catch((err)=>{
    //statement
})


Async & Await in JS :-

- async function always return a promise.
- syntax :-

async function myfunc(){
    //statement
}

note :- await pauses the execution of its surrounding async function until the promise is settled.
<!-- example :-
async (statement 1 )
await ->(statement 2 )
await ->(statement 3 )
await ->(statement 4) -->

practise question:-
1. create a promise that resolves with "Data fetched sucessfully" after 2 second.
then use then() to print the result.
concept-> promise(),reresolve(),then(),setTimeout()
2. create a function checkAge(age) that returns a promsie.
- if age is 18 or above,resolve with "you are eligible".
- otherwise ,reject with "you are not eligible"
handle both cases using .then() & .catch().
3. create a promsise that randomly either resolve or reject,then create an async function that uses:
try{

}catch(error){

}
to handle the result

API Handing /fetch API :-
-  the fetch API provides an interface for fetching data.
- it uses request & response object.
- the fetch() methods is used to fetch a data.

- syntax :-
let demo=fetch(URL)

//josn => javascripts object notation

status code of Node js :-
- 200 ->ok
- 201 ->create
- 202 ->accepted
- 300 ->multiple choice
- 302 -> found
- 400 -> bad request
- 402 -> payment required
- 404 -> Not found
- 406 -> not accept
- 408 -> request timeout
- 500 -> internal server error
- 502 -> bed gateway
- 504 -> gateway timeout

Closure in Javascript-:
-  A closure is the combination of a function and it's lexical environment,allowing the function to access variable from it's outer scope even the outer function has finished execution.

~~practice qs--
1. write a function createCounter() that..
- initialize private variable count=0
-return an object with two methods.
  ->increment()- increases count by 1
  ->getCount()-return current count.
2. write a function createMessage(msg) that returns another function,when the returned function is called,it should print the message.
3. create a function adda(a) that returns another function which takes b and returns a+b.

Spread operator:-
- the spraed operator(...) in javascript is used to expand element of an array,objects or iterable into individual elements.
- simply we can say that spread operator allows you to unpack values from arrays or object.

Rest operator:-
- the rest operator(...) collects multiple values into 

Higher order function:-
- a function that takes spread operator allows you to unpack values from arrays or object.

~~pratice Question :-
1. create a counter in javascript(increment & decreament).
2. create a simple web page with a button that changes text when clicked.


find() method in array:-
-> find() method returns the 1st element that satisfies a condition.
ex. const numbers-=[20,10,30,40,50]
const result= numbers.find((num)=> num>25)
//if no element satisfies the condition,find() returns undefined

reduce() method in array:-
- reduce is used to combine all array elements into a single value.
const number=[10,20,30,40]
const total=number.reduce((sum,num)=>{
  return sum+num
})
console.log(total)

call(),apply() & bind() in javascript-
- in javascript call(), apply() & bind() are used to control the value of 'this' inside a function.
imp.coding question for interview-
1. reverse a string
2. check palindrome
3. find largest number
4. find second largest number
5. reove duplicate from array
6. count frequency of character
7. find duplicate item
8. flattern an array
9. sort an array without sort().
10. find missing number
11. check anagram
12. fibonacci series
13. factorial
14. prime number
15. find intersection of two array
React JS:-
- react js is a fronted javascript library
- react was developed by facebook by software engineer jordan walke.
- react is also known as react js or ReactJS.
- basically react is a tool for building UI (user interface) components.

NPX:-
- npx stands for node package execute.
- purpose -> it is an npm package runner bundled automatically with npm.
- function-> it allows you to run & execute javascript package directly from the npm, without needing to install them permanently.
- storage-> it download the package to a temporary cache memory,execute the command & clear  it up right after. 
NPM:-
- npm stands for node package manager.
- puurpose-> it is the default package manager for node js.
- functinon-> it installs,updates & deletes javascript packages and dependenicies for our output.
- storage-> it saves package permanently either locally inside our project's "node modules " folder or globally on our system.

React Js History:-
- latest version of react js is 19.2.7
- initial release to the public was in july 2013.
- React js was 1st uesd in 2011 for facebook's newsfeed features.
- initially react gained lots of hate for the mix of javascript + HTML but in later stage or now these days 45% of software developer used react js as the core library for software development.
-  ".jsx" is the extension for react js.
- jsx stands for 'javascript XML' means javascript + HTML.
-----------------------------------------------------------
- when you are installing raect it will have multiple way to install and setup but there are 2 common way that wea are using react js is 
1. CRA(create-react-app)
2. Vite(fastest way to install react js)

File structure of a react js folder:-
1. readme.md->
- we will use readme.md for write some description or outline of our project.
2. package.json->
- it will keep scripts, version details & dependency of our project.
3. package-lock.json-> 
- it basically store dependency of package.json file.
4. .gitignore->
- files & folder ignored by git tracking..
5. src(source folder)->
- it is the main source folder where we can create file & write code in it.
6. public->
- public is used to take our website logo that show publically and we can store images and video in that public folder by creating separate folder.
7. Node modules->
- auto manages external dependencies that need for execute the project and we can say it is the god father of the react js project.

Props in React Js:-
- props stands for properties.
- props are passed to components via HTML attributes.

**practise qs for React Js:-
1. Create a functional component called "Greating" that takes a "name" prop and display "Hello, <name>!"
expected output-> Hello, Rakesh !
2. Create a component "userCard" that takes props : name,age & city and display them in a card format.
expected output-> 
name: Rakesh
age: 23
City: Bhubaneswar
3. create a component Button that accepts a label prop. If no lebel is passed, it should display "Click Me".
4. Create a parent component app that passes a message prop to a child component "MessageBox". The child should display the mesage.
expected output->
App-> MessageBox


React Hooks:-
- Hooks allow function to have access to state & other react features without using classes.
- they provide direct API to react concept like props,state,context etc...
- Basically hook is a function that let us "hook into" react state and lifecycle feature from functional component.
- there are many types of hooks are there but most used hooks are...

1. useState()
2. useEffect()
3. useRef()
4. useMemo()
5. useContext()
6. useReducer()
7. useCallback()

1. useState() Hook in React->
- the react useState() hook allows us to track the state of a functional component.
- state generally refers to data or properties that need to be tracking in an application.

import useState->
import{useState} from 'react'
initialize useState->
- we initialize our state by calling useState in our function component.
- useState accepts an initial state & return two value.
 1. the current state
 2. a funtion that updates the state
syntax:-[state, setState] =useState("initial value")
ex-> const [color,setColor] = useState("red")

useState() questions->
1. Toggle Button(on/off)
- create a toogle button that toggle between ON & OFF
- expected output:- ON-> OFF-> ON
2. create a TODO list
- user can add task
- tasks are displayed i a list
- each task has a delete button
3. Show/Hide password
- toggle button (show/hide)
- change input type dynamially 

useEffect() Hook in react :-
--------------------------------

- useEffect() is a react hook that lets us perform side effect in functional component, such as....
     
     -> fetching data from an API
     -> updating the DOM
     -> setting up timer
     -> adding event listener
syntax:-
import {useEffect} from "react";
useEffect(()=>{
  //add side effects here 
  return()=>{
    //cleanup code(optional)
  }
},[dependencies]);
1. Runs on Every Render->
- if you don't proviode any dependency array,the effect runs after every render.
syntax:-
useEffect(()=>{
  console.log("component rendered")
})
2. Runs only once(on Mount)
- pass an empty dependency array[].
syntax:-
useEffect(()=>{
  console.log("Component Mounted")
},[]);
3. Runs when dependency changes
- the effects runs only when the "count/dependency" changes.
syntax:-
useEffect(()=>{
  console.log("Component Mounted")

},[dependency]);
4. cleanup function in useEffect
- useful for removing event listener, clearing timer etc..
syntax:-'
useEffect(()=>{
  //add side effects here
  return ()=>{
    //cleanup code(optinal)
  }
},[dependencies]);

practice qs on useEffect:-
1. create a component with a button and input field. print"component rendered" in console every time component re-renders.
2. create 2 states->
- count
- name
print-> effect triggered
- only when either count or name changes
3. create 
- one input(text)
- one counter(count)
- print"count effect" only when count changes.not when typing in input.
4. create a component where,
- first effect runs only once
- second effect runs on every render
- third effect runs only when count changes.
5. create a login system with a boolean state"isLoggedIn"
- when user logs in-> print "user logged in"
- when user logs out-> do nothing
- condition-> useEffect should runs only when"isLoggedIn" becomes true.
Hint-> use dependency [isLoggedIn] & condition insid
e useEffect.

useRef() Hooks in react:-
- useRef is a react hook that let you sstore a value that doesn't cause re-render when it changes.
How we use it->
- it stores a value using .current
- it does not re-render the component when updated.
- used for->
  - accessing dom element
  - storing previous value

Practice question:-
1. Create a component that -> 
    - has a state count
    - uses useRef to store the previous value of count
    - show both :
        - current count
        - previous count
2. Create a component that -> 
    - tracks how many times the component rendered.
    - use useRef 
    - display render count in UI
3. Create a component that -> 
    - start a timer using setInterval
    - store interval ID using useRef
    - has 2 button :
        - start timer 
        - stop timer
4. create a component that ->
5. create a component that->
- display"first render" on first load.
- display "updated" on subsequent renders

use->use boolean ref like: isFirstRender
useMemo() Hooks in react JS:-
- useMemo is a react hook that optimizes performance by caching(memoization) a value so it doesn't get recalculated on every render.
- in simple way words we can say- only recalculated when needed, otherwise reuse the old value.
syntax:-
const memoization=useMemo(()=>{
  //expensive calculation
  return result;
},[dependency]);
- it runs the function when dependency changes.
- oterwise, it returns the cached value(memoized value/storage value)

why we use useMemo:-
- it prevent unnecessary calculation.
- improve performance
- useful for heavy computation/calculation.

Question of useMemo:-
1. remove duplicate from list(using useMemo)
- create an array with duplicate values.
- arr-[1,2,3,4,4,5]
- use useMemo to return a unique list
- add an input field
2. Calculate total price 
    - create a list of product 
    - cart = [
        {
            name: 'Shirt', 
            price: 500
        }, 
        {
            name: 'Shoose', 
            price: 1500
        }, 
        {
            name: 'Cap', 
            price: 300
        }, 
    ]
    - calculate total price using useMemo() 
    - add a text input
3. Count Even Numbers 
    - create a large array of numbers (ex. 1 to 10,000)
    - count how many nubers are even
    - use useMemo for counting 
    - add another state (like toggle button)

useCallback hooks in react js:-
- useCallback is a react hook that remember a function so it doesn't get re-created on every render.
why ue use it:-
- in react ,every time a component re-render & function are created again.
- this can cause unnecessary re-render in child component.
- so useCallback help to prevent that problem.
-syntax:-
const memorizedFunction=useCallback(()=>{
  //function logic
},[dependency]) 

useContext Hooks in react:-

qs on useContext Hooks:-
1. Language switcher->
- create a context for language(English,Hindi etc...)
- add a new button to switch language.
- change displayed text based on selected language.
2. Shoping cart count->
- create a cartcontext to store cart items count
- add "add to cart" button
- displayed total item in navbar
3. Nested component without props:-
- create 3 components: APP->Parent->Child
- pass data using useContext instead of props.
- display data in child
- avoid prop drilling

useReducer Hooks in react-js:-
- useREducer is a react hook used to manage complex state logics.
- we can say it is the powerful version of useState.
- best to use,when->
- state has multiple values.
   - logic is complex
   - many action changes the state
- syntax:-
const[state,dispatch] =useReducer(reducer,initialState);
- where,state->current value
   dispatch->function to send action
   reducer->function that updates the state 

~Virtual DOM in react JS:-
- virtual DOM is a lightweight copy of the real DOM.
- like we can say ->
  -real dom->Actual House
  - virtual dom-> a blueprint(copy of the house)
process of the virtual DOM->
- Instead of changing the real dom every time,react uses virtual dom for
  - updates the virtual dom
  - compares it with the previous version
  - changes only the necessary parts in real dom.

**why virtual dom is useful?
- fast update
- efficient rendering
- avoid unnecessary full page reload
- improve performance

React Router DOM in React JS:-
- react router dom is a library used in react to handle navigation between pages without reloading the whole website.
-take a eg:-
 - /home
 - /about
 - /contact
- react router lets you switch between these pages without refreshing the page.

Axios in react JS:-
- axios is a popular javascript library used to make HTTP request (API call) from the browser.
 - it helps you fetch data from API's
 - works with GET,POST,PUT,PATCH,DELETE 
 - return data in a clean jso format
 - mainlly easier than fetch()