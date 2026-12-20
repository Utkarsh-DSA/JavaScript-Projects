let count = 0;

let countDisplay = document.querySelector("#count");
let decrease = document.querySelector(".decrease");
let reset = document.querySelector(".reset");
let increase = document.querySelector(".increase");


 increase.addEventListener("click",  function() {
    count++;
    countDisplay.innerText = count;
  });


  decrease.addEventListener("click", function() {
    count--;
    countDisplay.innerText = count;
  });


   reset.addEventListener("click", function() {
    count = 0;
    countDisplay.innerText = count;
  });
 
  
  
