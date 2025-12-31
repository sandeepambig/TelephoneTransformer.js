const input = document.querySelector("input");

let previousValue = '' ;
let firstThreeNumbers = '';

input.addEventListener("input",(e)=>{

   const inputValue = e.target.value;

   if(inputValue.length === 4 && previousValue . length < inputValue.length){
    firstThreeNumbers = inputValue.substring(0,3);
    input.value = `+(${inputValue.substring(0,3)}) - ${inputValue[inputValue.length-1]}`;
   }
   else if (inputValue.length === 9 && previousValue.length > inputValue.length){

    input.value = firstThreeNumbers ;
   }

   previousValue = inputValue ;
})