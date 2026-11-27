let userInput = document.querySelector("#userInput")
let add = document.querySelector("#addBtn")
let del = document.querySelector("#delBtn")
let reset = document.querySelector("#resetBtn")
let ul = document.querySelector("#todo-list")
let mesge = document.querySelector("#msg")

function btn() {
    if (userInput.value == "") {
        mesge.innerHTML = "Write Some thing"
        return 1
    }

    mesge.innerHTML = ""

    let list = document.createElement("li")
    let span = document.createElement("span")
    let text = document.createTextNode(userInput.value)
    span.appendChild(text)

    let editBtn = document.createElement("button")
    editBtn.innerText = "Edit"
    editBtn.className = "edit-btn"

    editBtn.addEventListener("click", function () {
        if (editBtn.innerText == "Edit") {
            let editBox = document.createElement("input")
            editBox.type = "text"
            editBox.value = span.innerText
            list.replaceChild(editBox, span)
            editBtn.innerText = "Save"
            editBox.focus()
        } else {
            let editBox = list.querySelector("input")
            if (editBox.value != "") {
                span.innerText = editBox.value
            }
            list.replaceChild(span, editBox)
            editBtn.innerText = "Edit"
        }
    })

    list.appendChild(span)
    list.appendChild(editBtn)
    ul.appendChild(list)
    userInput.value = ""
}

reset.addEventListener("click", function () {
    ul.innerHTML = ""
    mesge.innerText = ""
})

del.addEventListener("click", function () {
    if (ul.lastElementChild) {
        let deletedText = ul.lastElementChild.querySelector("span").innerText
        let savedTasks = JSON.parse(localStorage.getItem("deletedTasks")) || []
        savedTasks.push(deletedText)
        localStorage.setItem("deletedTasks", JSON.stringify(savedTasks))
        ul.lastElementChild.remove()
        mesge.innerText = ""
    } else {
        mesge.innerHTML = "No task to delete"
    }
})