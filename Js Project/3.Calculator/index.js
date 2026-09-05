let buttons = document.querySelectorAll(".calc-btn");   // only numbers/operators
let display=document.querySelector("#display");
let equals=document.querySelector(".equals");
let clr=document.querySelector(".clr");
let backspace=document.querySelector(".backspace")

buttons.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        display.value +=btn.innerText;
    })
})

clr.addEventListener("click",()=>{
    display.value=""

})

backspace.addEventListener("click",()=>{
    display.value=display.value.slice(0,-1)
})

equals.addEventListener("click",()=>{
    let expression=display.value;

    let operators=["+","-","*","%","/"];

    let operator=operators.find((op)=>expression.includes(op))

    if(!operator){
        return;
    }

    let parts=expression.split(operator);
    let num1=Number(parts[0])
    let num2=Number(parts[1])

    let result;
    if(operator=="+"){
        result=num1+num2;
    }else if(operator=="-"){
        result=num1-num2;
    }else if(operator=="*"){
        result=num1*num2;
    }else if(operator=="%"){
        result=num1%num2;
    }else if(operator=="/"){
        result=num1/num2;
    }

    display.value=result
})
