let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");

if(taskInput.value.trim()==""){
alert("Enter a Task");
return;
}

tasks.push({
text:taskInput.value,
date:taskDate.value,
completed:false
});

taskInput.value="";
taskDate.value="";

saveTasks();
displayTasks();

}

function displayTasks(){

const list=document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

if(task.completed)
li.classList.add("completed");

li.innerHTML=`

<span>

<strong>${task.text}</strong><br>

<small>${task.date}</small>

</span>

<div class="actions">

<button onclick="completeTask(${index})">✔</button>

<button onclick="editTask(${index})">✏</button>

<button onclick="deleteTask(${index})">🗑</button>

</div>

`;

list.appendChild(li);

});

}

function completeTask(index){

tasks[index].completed=!tasks[index].completed;

saveTasks();

displayTasks();

}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].text);

if(newTask!=null && newTask!=""){

tasks[index].text=newTask;

saveTasks();

displayTasks();

}

}

function deleteTask(index){

if(confirm("Delete this task?")){

tasks.splice(index,1);

saveTasks();

displayTasks();

}

}