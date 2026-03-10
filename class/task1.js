let tasks = [];
export function addTask(task) {
    if (task) {
        tasks.push(task);
    }
}
export function renderTask(taskListElement) {
    tasks.forEach((task,index)=>{
        let li = document.createElement('li');
        li.textContent = task;
        
    })
}