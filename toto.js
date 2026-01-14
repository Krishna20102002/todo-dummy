let btn=document.querySelector("#btn")
// document.getElementById("btn")
const additem=()=>{
    //read user input from the user
    let userinput=document.querySelector("#inp").value
    let listitem=document.createElement("li")
    listitem.textContent=userinput
    // console.log(listitem);
    //target the list
    let list=document.querySelector("#todo") //todo determines where to add if u give this to a div it will add it to a div
    //add item
    list.appendChild(listitem)
}
btn.addEventListener("click",additem)