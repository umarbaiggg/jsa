let userInput = document.querySelector("#userInput")
let add = document.querySelector("#addBtn")
let del = document.querySelector("#delBtn")
let reset = document.querySelector("#resetBtn")
let ul = document.querySelector("#todo-list")
let mesge = document.querySelector("#msg")
let undo = document.querySelector("#undoBtn")

function btn() {
    if (userInput.value == "") {
        mesge.innerHTML = "Write Some thing"
        return 1
    }
        mesge.innerHTML = ""
        let list = document.createElement("li")
        let text = document.createTextNode(userInput.value)
        list.appendChild(text)
        ul.appendChild(list)
        userInput.value = ""
}

reset.addEventListener("click", function () {
    ul.innerHTML = ""
    mesge.innerText = ""
})
del.addEventListener("click", function () {
    if (ul.lastElementChild) {
        let deletedText = ul.lastElementChild.textContent;
        let savedTasks = JSON.parse(localStorage.getItem("deletedTasks")) || [];
        savedTasks.push(deletedText);
        localStorage.setItem("deletedTasks", JSON.stringify(savedTasks));
        ul.lastElementChild.remove();
        mesge.innerText = "";
    } else {
        mesge.innerHTML = "No task to delete";
    }
});

undo.addEventListener("click", function () {
    let savedTasks = JSON.parse(localStorage.getItem("deletedTasks")) || [];

    if (savedTasks.length === 0) {
        mesge.innerHTML = "Nothing to undo";
        return;
    }

    mesge.innerHTML = "";
    let lastDeletedTask = savedTasks.pop();
    localStorage.setItem("deletedTasks", JSON.stringify(savedTasks));
    let list = document.createElement("li")
    let text = document.createTextNode(lastDeletedTask)
    list.appendChild(text)
    ul.appendChild(list)
})


