function addTask(){

let input = document.getElementById("taskInput")
let task = input.value

let li = document.createElement("li")
li.innerText = task

document.getElementById("taskList").appendChild(li)

input.value = ""

}