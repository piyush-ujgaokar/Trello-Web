function addTask(columnId){
    let input=document.getElementById(`${columnId}-input`)
    const taskText=input.value.trim();
    // console.log(columnId);
    


    if(taskText===""){
        return;
    }
    const taskDate=new Date().toLocaleString();
    // console.log(taskDate);
    
    const taskElement= createTaskElement(taskText,taskDate)

    document.getElementById(`${columnId}-task`).appendChild(taskElement);
    updateTaskCount(columnId)
    input.value="";

    saveTasksToLocalStorage(columnId,taskText,taskDate)

}

let draggedItem=null;
let rightCardClicked=null;
document.addEventListener("DOMContentLoaded",loadTasksFromLocalStorage)

function createTaskElement(taskText,taskDate){
    const element=document.createElement("div");
    element.innerHTML=`<span>${taskText}</span></br><small class="time">${taskDate}</small>`
    element.classList.add("card");
    element.draggable=true
    element.addEventListener("dragstart", dragstart)
    element.addEventListener("dragend", dragend)

    element.addEventListener("contextmenu", function(event){
        event.preventDefault();
        rightCardClicked=this;
        showContextMenu(event.pageX,event.pageY);
    })
    return element;
}

function dragstart(){
    this.classList.add("dragging")
    draggedItem=this;
}

function dragend(){
    this.classList.remove("dragging")
    draggedItem=null;
    ["todo","doing","done"].forEach((columnId)=>{
        updateTaskCount(columnId)
        updateLocalStorage();
    })
}

let columns=document.querySelectorAll(".column .text");

columns.forEach((column)=>{
    column.addEventListener("dragover", dragover)
})

function dragover(event){
    event.preventDefault();
    this.appendChild(draggedItem)
}


const contextmenu=document.querySelector(".context-menu");
function showContextMenu(x, y){

        contextmenu.style.left=`${x}px`;
        contextmenu.style.top=`${y}px`;
        contextmenu.style.display="block";

        }

document.addEventListener("click",()=>{
    contextmenu.style.display="none";
})

function edittask(){
    if(rightCardClicked !== null){
        let newTask=prompt("Edit Task - ",rightCardClicked.textContent)
        if(newTask !==""){
                rightCardClicked.textContent=newTask;
                updateLocalStorage()
        }
    }
}

function removetask(){
    if(rightCardClicked !== null){
        const columnId=rightCardClicked.parentElement.id.replace("-task","");
        rightCardClicked.remove();
        console.log(columnId);

        updateLocalStorage();
        updateTaskCount(columnId)
        
    }
    
}

function updateTaskCount(columnId){
   const count=document.querySelectorAll(`#${columnId}-task .card`).length;
   document.getElementById(`${columnId}-count`).textContent=count;
    
}


function saveTasksToLocalStorage(columnId,taskText,taskDate){
    const tasks=JSON.parse(localStorage.getItem(columnId)) || [];
    tasks.push({text:taskText, date:taskDate});
    localStorage.setItem(columnId,JSON.stringify(tasks))
}

function loadTasksFromLocalStorage(){
    ["todo","doing","done"].forEach((columnId)=>{
        const tasks=JSON.parse(localStorage.getItem(columnId)) || [];
        tasks.forEach(({text,date})=>{
            const taskElement=createTaskElement(text,date);
            document.getElementById(`${columnId}-task`).appendChild(taskElement)
        });
         updateTaskCount(columnId)
    })
}

function updateLocalStorage(){
     ["todo","doing","done"].forEach((columnId)=>{
        const tasks=[];
        document.querySelectorAll(`#${columnId}-task .card`).forEach((card)=>{
            const taskText=card.querySelector("span").textContent;
            const taskDate=card.querySelector("small").textContent;
            tasks.push({text:taskText, date:taskDate})
        });
        localStorage.setItem(columnId, JSON.stringify(tasks))
     })

     localStorage.clear()
    
}



