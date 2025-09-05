let body=document.querySelector("body") ;
let close =body.querySelector(".close") ;
let sidebar=body.querySelector(".sidebar") ;
close.addEventListener('click',function(){
    sidebar.classList.toggle("closed");
});