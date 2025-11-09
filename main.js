let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let taskDiv = document.querySelector(".tasks");

let arrayOfTask = [];

if (localStorage.getItem("tasks")) {
    arrayOfTask = JSON.parse(localStorage.getItem("tasks"));
}

getDataFromLocalStorage();


submit.onclick = function () {
    if(input.value !== '') {
        addTaskToArray(input.value)
        input.value = '';
    }
};

taskDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("del")) {
        deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
        e.target.parentElement.remove();
    }
    if(e.target.classList.contains("task")) {
        toggleTaskWith(e.target.getAttribute("data-id"))
        e.target.classList.toggle("done");
    }
})



function addTaskToArray (taskText) {
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false,
    };
    arrayOfTask.push(task);
    
    addElementToPageFrom(arrayOfTask);
    addDataToLocalStorageFrom(arrayOfTask)
}

function addElementToPageFrom(arrayOfTask) {
    taskDiv.innerHTML = '';
    arrayOfTask.forEach(task => {

        let div = document.createElement("div");
        div.className = "task";
        if(task.completed) {
            div.className = "task done"
        }
        div.setAttribute("data-id", task.id);
        div.append(document.createTextNode(task.title));

        let span = document.createElement("span");
        span.className = "del";
        span.append(document.createTextNode("Delete"));

        div.append(span);  
        taskDiv.append(div)

    });
}
 function addDataToLocalStorageFrom(arrayOfTask) {
    window.localStorage.setItem("tasks", JSON.stringify(arrayOfTask))
 }

 function getDataFromLocalStorage() {
    let data = window.localStorage.getItem("tasks");
    if (data) {
        let tasks = JSON.parse(data);
        addElementToPageFrom(tasks);
    }
 }
 function deleteTaskWith (taskId) {
    arrayOfTask = arrayOfTask.filter((task) => task.id != taskId);
    addDataToLocalStorageFrom(arrayOfTask);
 }

 function toggleTaskWith(taskId) {
for (let i = 0; i < arrayOfTask.length; i++) {
    if (arrayOfTask[i].id == taskId) {
        arrayOfTask[i].completed = !arrayOfTask[i].completed;
        // arrayOfTask[i].completed == false ? (arrayOfTask[i].completed == true) : (arrayOfTask[i].completed == false);
    }
}
    addDataToLocalStorageFrom(arrayOfTask);
}
// taskDiv.innerHTML = '';
window.localStorage.removeItem("task")
