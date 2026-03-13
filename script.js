var addBtn = document.getElementById("addBtn");
var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

// ENTER key se bhi task add ho
taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){

    var taskText = taskInput.value.trim();

    if(taskText === "") return;

    var li = document.createElement("li");
    li.innerText = taskText;

    li.addEventListener("click", function(){
        li.classList.toggle("completed");
        saveData();
    });

    var deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";

    deleteBtn.onclick = function(){
        li.remove();
        saveData();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";

    saveData();
}

function saveData(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function showTask(){
    taskList.innerHTML = localStorage.getItem("tasks") || "";

    // reload ke baad events wapas attach
    var items = taskList.querySelectorAll("li");

    items.forEach(function(li){
        li.addEventListener("click", function(){
            li.classList.toggle("completed");
            saveData();
        });

        var deleteBtn = li.querySelector("button");
        deleteBtn.onclick = function(){
            li.remove();
            saveData();
        };
    });
}

showTask();