let colorChanger=document.querySelector("#colorChanger");
let btn=document.querySelector("#btn")


// hex color genrerator function
function randomColor(){
let character="0123456789ABCDEF";
let color="#";

// six hex color code 
for(let i=1;i<=6;i++){

    //genrate the random index between 0 t0 15
    let randomIndex=Math.floor(Math.random()*16);
    color=color+character[randomIndex];

}
return color;
}
btn.addEventListener("click",()=>{
    let color=randomColor();
    document.body.style.backgroundColor=color;
    colorChanger.textContent=color;
})

