// let newText=document.querySelector("#para")
// let button=document.getElementById("btn")
// button.addEventListener("click", function () {
//     newText.textContent = "button clicked!";
//   });

// let Entertext=document.getElementById("id1")
// let paragraph=document.getElementById("para")
// Entertext.addEventListener("input",function(event){
//     paragraph.textContent=event.target.value
// })


// let Text=document.getElementById("id1")
// Text.addEventListener("keydown", function (event) {
//     console.log(event.key);
//   }); 

let btn=document.getElementById("button")
btn.addEventListener("click",function(event){
  console.log("button text-",event.target.textContent);
  console.log("the event type-",event.type);
  console.log("the clicked element-",event.target);
})