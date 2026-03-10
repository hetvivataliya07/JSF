import { addTask , renderTask } from "./task1.js";
const task = document.getElementById('newTask');
const btn = document.getElementById('addTask');
const ul = document.getElementById('taskList');
btn.addEventListener("click", ()=>{
    addTask(task);
    renderTask(ul);
    task = "";
})