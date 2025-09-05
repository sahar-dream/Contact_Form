
let form=document.querySelector("form");
let inputs=document.querySelectorAll("input:not([type=submit]), textarea") ;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
form.addEventListener('submit', function(e) {
    e.preventDefault();
   let  hasError=false;
    inputs.forEach(input=>{
      

         if(input.value.trim()===""){
	input.nextElementSibling.textContent =`${input.dataset.type} is required`;
    hasError=true;
         }
         else if(input.dataset.type==="E-mail"&& !emailRegex.test(input.value.trim())){
            input.nextElementSibling.textContent =`${input.dataset.type} is invalid`;
            hasError=true;
         }
          else if(input.dataset.type==="Full Name"&&( input.value.length)<=5 ){
            input.nextElementSibling.textContent =`${input.dataset.type} is invalid`;
            hasError=true;
         }
         
    else{
        input.nextElementSibling.textContent ='';
 
       
    
    } 
    
   
    } 
   
    );
         if(hasError===false){ inputs.forEach(input=>input.value="");}
    

});