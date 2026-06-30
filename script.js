let input  =document.querySelector("input")
let btn =document.querySelector(".AddTask")
let ul=document.querySelector("ul")
let err=document.querySelector("small")


// adding task on button click 

btn.addEventListener("click",(first) => { 
    if(input.value===""){
        input.style.borderColor="red"
        input.placeholder="please Enter your Task"
        err.style.display="flex"
        return;
    }
    else{
        input.style.outlineColor="black"
        input.placeholder="please enter task"
        err.style.display="none"

    }


    let item=document.createElement("li")
    item.innerText=input.value;
    ul.appendChild(item)
    input.value=""


    // creating delete button 

    let Delbtn=document.createElement("button")
    Delbtn.textContent="Remove"
    Delbtn.classList.add("delete")
    item.appendChild(Delbtn)

 })


 ul.addEventListener("click",function(e){
    console.log(e);
    let btnn=e.target.nodeName;
    if(btnn==="BUTTON"){
        let itm=e.target.parentElement
        itm.remove()

    }
    
 })