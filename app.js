let inputText = document.querySelector(".inputText");
let allList = document.querySelector(".allList");
let pages = document.querySelectorAll(".page-container p")


let todos = JSON.parse(localStorage.getItem("todos-list")) || [];
console.log(todos)


function clearBtn(){
    todos.splice(0,todos.length);
    localStorage.setItem("todos-list",JSON.stringify(todos))
    showTask()
}


// make status alive 
pages.forEach(page=>{

    page.addEventListener("click",()=>{
        document.querySelector("p.active").classList.remove("active");
        page.classList.add("active")
        showTask(page.id)
    })
})
// Edit Task 
let editTaskId = null;
let editTask = false;

function editAction(taskId){
    let task = todos.find (t=> t.id === taskId);
    console.log(task)
    if(!task) return;

    inputText.value = task.task;
    editTaskId = taskId;
    editTask = true;
};


//delete task
 function deleteAction(taskId){
    todos = todos.filter(task=> task.id !== taskId);
    console.log(todos)
    localStorage.setItem("todos-list",JSON.stringify(todos))
    showTask(getActiveTab());
 }

// check task 
function checkTask(taskId){
    let task = todos.find(t =>t.id === taskId);
    if(!task) return;

    task.status = task.status === "pending" ? "complete" : "pending";
    localStorage.setItem("todos-list",JSON.stringify(todos))
    showTask(getActiveTab());
    // console.log(input);
    // let checktask = input.parentElement.lastElementChild;
    // console.log(checktask)
    // if(input.checked){
    //     checktask.classList.add("check");
    //     todos[input.id].status = "complete";
    // }else{
    //     checktask.classList.remove("check");
    //     todos[input.id].status = "pending";
    
    // }
    //     localStorage.setItem("todos-list",JSON.stringify(todos))

}
// store in localStorage   
document.addEventListener("keyup",e=>{
    let userInput = inputText.value.trim();
    if(e.key === "Enter" && userInput){
        if(editTask){
            let task = todos.find(t => t.id === editTaskId);
            console.log(task)
            if(task){
                task.task = userInput;
            }
            editTaskId = null;
            editTask = false;
        }else{
            if(!todos){
            todos = []
        };
        // change list id to date.now() to avoid duplicate id when delete task and add new task
        let list = {id: Date.now(), task:userInput, status:"pending"};
        
        todos.push(list);
        }
        
        inputText.value = ""; 
        localStorage.setItem("todos-list",JSON.stringify(todos))
        // showTask("all");
        // setActiveTab("all");
        showTask(getActiveTab())
    }

})

//show task
function showTask(pageId){
    let li = "";
    todos.forEach(tasks=>{
        // console.log(tasks,id);
        let chktask = tasks.status === "complete" ? "check" : "";
        let chkbox = tasks.status === "complete" ? "checked" : "";

        if(pageId === tasks.status || pageId === "all" ){

        li += `
        <li class="list-container">
                        <label class="check-container">
                            <input type="checkbox" onclick="checkTask(${tasks.id})" ${chkbox}>
                            <p class="task-text ${chktask}">${tasks.task}</p>
                        </label>
                    
                        <div>
                            <img src="./img/pen-to-square-solid (1).svg" alt="" onclick = "editAction(${tasks.id})">
                            <img src="./img/trash-solid (1).svg" alt="" onclick = "deleteAction(${tasks.id})">
                        </div>
        </li>
    `;
        }

    })
    allList.innerHTML = li || `<p class="noTask"> No tasks in here </p>`
}

// when you are in complete tab and add a new task 
// the active tab will change to all tab

// function setActiveTab(id){
//     document.querySelector(".page-container .active").classList.remove("active");
//     document.getElementById(id).classList.add("active");
// }
// setActiveTab("all");

// showTask("all")

// when you are in complete tab
// and add a new task 
// it will not show in complete tab 

function getActiveTab(){
    return document.querySelector(".page-container .active").id;

}
let currentTab = getActiveTab();
showTask(currentTab);