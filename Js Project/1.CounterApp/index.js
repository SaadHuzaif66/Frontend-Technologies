let count=0;
let increment=document.getElementById("plus");
let decrement=document.getElementById("minus");
let reset=document.getElementById("reset");
let result=document.getElementById("count")


// plus logic
increment.addEventListener("click",()=>{
    count++;
    result.textContent=count;
})

// decrement logic
decrement.addEventListener("click",()=>{
    count--;
    result.textContent=count;
})

//reset logic
reset.addEventListener("click",()=>{
    count=0;
    result.textContent=count;
})