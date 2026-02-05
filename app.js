function addtodo() {

    let input = document.getElementById("todoinput");
    let task = input.value;

    if (task === "") {
        alert('please enter a task');
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    deleteBtn.onclick = function () {
        li.remove();
    }

    li.appendChild(deleteBtn);
    document.getElementById("todolist").appendChild(li);

    input.value = "";


}